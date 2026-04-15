import * as THREE from 'three';
import { config } from './config.js';
import { platforms, getNearbyPlatforms } from './level.js';

// ══════════════════════════════════════════════════════════
//  ENEMY SYSTEM  — Canvas-API rendered sprites
//
//  Five types:
//    GOOMBA      (moving)  — patrols left/right, killed by stomp
//    SPIKE       (static)  — spiky obstacle, must be dodged
//    KOOPA       (moving)  — fast turtle, stomp turns into shell
//    PARAGOOMBA  (flying)  — winged goomba, swoops sine-wave
//    BULLETBILL  (flying)  — fast horizontal projectile
// ══════════════════════════════════════════════════════════

// DELTA-TIME: Module-level dt so checkEnemyCollisions can access it
let _moduleDt = 1/60;

export const enemies = [];
let playerLives = 6;
let invincibleTimer = 0;
let deathParticles = [];

// PERF: Pre-created Color objects to avoid per-frame allocations
const COLOR_FLASH = new THREE.Color(0xff6600);
const COLOR_BLACK = new THREE.Color(0x000000);

// PERF: Cull distance — enemies beyond this from camera skip full AI updates
const CULL_DISTANCE = 35;

export function getLives() { return playerLives; }
export function addLife() { playerLives = Math.min(playerLives + 1, 8); }
export function setLives(l) { playerLives = l; }
export function setStarInvincible(t) { invincibleTimer = Math.max(invincibleTimer, t); }

// ─── Canvas texture: Goomba ───
function createGoombaTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Body — brown mushroom shape
  const bodyGrad = x.createRadialGradient(64, 78, 8, 64, 78, 42);
  bodyGrad.addColorStop(0, '#c8844a');
  bodyGrad.addColorStop(0.6, '#8b5e3c');
  bodyGrad.addColorStop(1, '#5a3420');
  x.beginPath(); x.ellipse(64, 78, 42, 38, 0, 0, Math.PI * 2); x.fillStyle = bodyGrad; x.fill();

  // Cap — dark brown mushroom cap
  const capGrad = x.createRadialGradient(64, 42, 5, 64, 50, 50);
  capGrad.addColorStop(0, '#a0522d');
  capGrad.addColorStop(0.5, '#6b3a1f');
  capGrad.addColorStop(1, '#3e1f0e');
  x.beginPath(); x.ellipse(64, 45, 48, 35, 0, Math.PI, Math.PI * 2); x.fillStyle = capGrad; x.fill();
  // Cap bottom edge
  x.beginPath(); x.ellipse(64, 45, 48, 8, 0, 0, Math.PI); x.fillStyle = '#3e1f0e'; x.fill();

  // Eyes — angry white with black pupils
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(50, 62, 10, 12, -0.15, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(78, 62, 10, 12, 0.15, 0, Math.PI * 2); x.fill();
  // Pupils
  x.fillStyle = '#111';
  x.beginPath(); x.arc(53, 64, 5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(75, 64, 5, 0, Math.PI * 2); x.fill();
  // Angry eyebrows
  x.strokeStyle = '#3e1f0e'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(40, 52); x.lineTo(55, 50); x.stroke();
  x.beginPath(); x.moveTo(88, 52); x.lineTo(73, 50); x.stroke();

  // Mouth — frown
  x.strokeStyle = '#2a1008'; x.lineWidth = 2.5;
  x.beginPath(); x.arc(64, 82, 10, 0.2, Math.PI - 0.2); x.stroke();

  // Teeth
  x.fillStyle = '#fff';
  x.fillRect(58, 80, 5, 5);
  x.fillRect(66, 80, 5, 5);

  // Feet
  x.fillStyle = '#222';
  x.beginPath(); x.ellipse(46, 112, 14, 8, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(82, 112, 14, 8, 0, 0, Math.PI * 2); x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Spike (piranha/spike trap) ───
function createSpikeTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Base — dark metallic
  const baseGrad = x.createLinearGradient(0, 90, 0, 128);
  baseGrad.addColorStop(0, '#555');
  baseGrad.addColorStop(1, '#222');
  x.fillStyle = baseGrad;
  x.fillRect(24, 90, 80, 38);
  // Base highlight
  x.fillStyle = 'rgba(255,255,255,0.12)';
  x.fillRect(24, 90, 80, 6);

  // Spikes — sharp red triangles
  const spikePositions = [28, 46, 64, 82, 100];
  spikePositions.forEach((sx, i) => {
    const grad = x.createLinearGradient(sx, 90, sx, 10);
    grad.addColorStop(0, '#cc2222');
    grad.addColorStop(0.5, '#ff4444');
    grad.addColorStop(0.85, '#ff6666');
    grad.addColorStop(1, '#ffcccc');
    x.beginPath();
    x.moveTo(sx - 9, 90);
    x.lineTo(sx, 14 + (i % 2) * 12);
    x.lineTo(sx + 9, 90);
    x.closePath();
    x.fillStyle = grad;
    x.fill();
    // Spike edge highlight
    x.strokeStyle = 'rgba(255,200,200,0.4)';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(sx - 9, 90);
    x.lineTo(sx, 14 + (i % 2) * 12);
    x.stroke();
  });

  // Warning stripes on base
  x.fillStyle = '#dd3333';
  for (let i = 0; i < 4; i++) {
    x.fillRect(28 + i * 20, 100, 8, 4);
  }

  // Glow at tips
  spikePositions.forEach((sx, i) => {
    const glow = x.createRadialGradient(sx, 16 + (i % 2) * 12, 0, sx, 16 + (i % 2) * 12, 10);
    glow.addColorStop(0, 'rgba(255,100,100,0.5)');
    glow.addColorStop(1, 'rgba(255,100,100,0)');
    x.fillStyle = glow;
    x.fillRect(sx - 10, 6 + (i % 2) * 12, 20, 20);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Koopa Troopa (turtle enemy) ───
function createKoopaTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Shell — green with hexagon pattern
  const shellGrad = x.createRadialGradient(64, 55, 5, 64, 60, 42);
  shellGrad.addColorStop(0, '#4caf50');
  shellGrad.addColorStop(0.5, '#2e7d32');
  shellGrad.addColorStop(1, '#1b5e20');
  x.beginPath(); x.ellipse(64, 58, 38, 34, 0, 0, Math.PI * 2); x.fillStyle = shellGrad; x.fill();

  // Shell highlight
  x.fillStyle = 'rgba(255,255,255,0.15)';
  x.beginPath(); x.ellipse(54, 46, 18, 12, -0.3, 0, Math.PI * 2); x.fill();

  // Shell pattern — hexagonal lines
  x.strokeStyle = '#1a4f1a';
  x.lineWidth = 1.5;
  // Vertical center line
  x.beginPath(); x.moveTo(64, 30); x.lineTo(64, 85); x.stroke();
  // Horizontal lines
  x.beginPath(); x.moveTo(32, 50); x.lineTo(96, 50); x.stroke();
  x.beginPath(); x.moveTo(36, 68); x.lineTo(92, 68); x.stroke();
  // Diagonal accents
  x.beginPath(); x.moveTo(42, 35); x.lineTo(64, 50); x.lineTo(86, 35); x.stroke();
  x.beginPath(); x.moveTo(38, 75); x.lineTo(64, 68); x.lineTo(90, 75); x.stroke();

  // Shell outline
  x.strokeStyle = '#0d3311';
  x.lineWidth = 2.5;
  x.beginPath(); x.ellipse(64, 58, 38, 34, 0, 0, Math.PI * 2); x.stroke();

  // Shell belly (bottom)
  const bellyGrad = x.createLinearGradient(0, 80, 0, 100);
  bellyGrad.addColorStop(0, '#ffe0a0');
  bellyGrad.addColorStop(1, '#e8c870');
  x.fillStyle = bellyGrad;
  x.beginPath(); x.ellipse(64, 88, 28, 14, 0, 0, Math.PI); x.fill();

  // Head — peeking out right side
  const headGrad = x.createRadialGradient(100, 52, 2, 98, 54, 16);
  headGrad.addColorStop(0, '#66bb6a');
  headGrad.addColorStop(1, '#388e3c');
  x.fillStyle = headGrad;
  x.beginPath(); x.ellipse(98, 52, 16, 14, 0.2, 0, Math.PI * 2); x.fill();

  // Beak / snout
  x.fillStyle = '#fff9c4';
  x.beginPath(); x.ellipse(112, 56, 8, 5, 0.1, 0, Math.PI * 2); x.fill();

  // Eye — big cute eye
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(102, 48, 7, 9, 0, 0, Math.PI * 2); x.fill();
  // Pupil
  x.fillStyle = '#111';
  x.beginPath(); x.arc(104, 49, 4, 0, Math.PI * 2); x.fill();
  // Eye shine
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(106, 46, 2, 0, Math.PI * 2); x.fill();

  // Angry eyebrow
  x.strokeStyle = '#1b5e20'; x.lineWidth = 2.5;
  x.beginPath(); x.moveTo(94, 42); x.lineTo(108, 40); x.stroke();

  // Feet — yellow
  x.fillStyle = '#fdd835';
  x.beginPath(); x.ellipse(46, 104, 12, 7, -0.1, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(82, 104, 12, 7, 0.1, 0, Math.PI * 2); x.fill();
  // Shoe outlines
  x.strokeStyle = '#f57f17'; x.lineWidth = 1.5;
  x.beginPath(); x.ellipse(46, 104, 12, 7, -0.1, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.ellipse(82, 104, 12, 7, 0.1, 0, Math.PI * 2); x.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Koopa Shell (when stomped) ───
function createKoopaShellTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Shell body
  const shellGrad = x.createRadialGradient(64, 64, 5, 64, 64, 48);
  shellGrad.addColorStop(0, '#4caf50');
  shellGrad.addColorStop(0.6, '#2e7d32');
  shellGrad.addColorStop(1, '#1b5e20');
  x.beginPath(); x.ellipse(64, 64, 44, 36, 0, 0, Math.PI * 2); x.fillStyle = shellGrad; x.fill();

  // Pattern lines
  x.strokeStyle = '#1a4f1a'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(64, 30); x.lineTo(64, 98); x.stroke();
  x.beginPath(); x.moveTo(24, 58); x.lineTo(104, 58); x.stroke();
  x.beginPath(); x.moveTo(28, 74); x.lineTo(100, 74); x.stroke();
  x.beginPath(); x.moveTo(34, 38); x.lineTo(64, 58); x.lineTo(94, 38); x.stroke();
  x.beginPath(); x.moveTo(32, 82); x.lineTo(64, 74); x.lineTo(96, 82); x.stroke();

  // Shell outline
  x.strokeStyle = '#0d3311'; x.lineWidth = 3;
  x.beginPath(); x.ellipse(64, 64, 44, 36, 0, 0, Math.PI * 2); x.stroke();

  // Highlight
  x.fillStyle = 'rgba(255,255,255,0.2)';
  x.beginPath(); x.ellipse(50, 50, 20, 14, -0.3, 0, Math.PI * 2); x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: ParaGoomba (flying goomba with wings) ───
function createParaGoombaTexture() {
  const s = 160, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // ----- Wings (drawn behind body) -----
  // Left wing
  const wingGrad1 = x.createLinearGradient(5, 30, 35, 70);
  wingGrad1.addColorStop(0, '#e3f2fd');
  wingGrad1.addColorStop(1, '#90caf9');
  x.fillStyle = wingGrad1;
  x.beginPath();
  x.moveTo(35, 55);
  x.quadraticCurveTo(10, 20, 5, 28);
  x.quadraticCurveTo(-2, 40, 15, 55);
  x.quadraticCurveTo(5, 50, 8, 42);
  x.quadraticCurveTo(2, 55, 20, 62);
  x.closePath();
  x.fill();
  x.strokeStyle = '#64b5f6'; x.lineWidth = 1.5; x.stroke();

  // Right wing
  const wingGrad2 = x.createLinearGradient(125, 30, 155, 70);
  wingGrad2.addColorStop(0, '#e3f2fd');
  wingGrad2.addColorStop(1, '#90caf9');
  x.fillStyle = wingGrad2;
  x.beginPath();
  x.moveTo(125, 55);
  x.quadraticCurveTo(150, 20, 155, 28);
  x.quadraticCurveTo(162, 40, 145, 55);
  x.quadraticCurveTo(155, 50, 152, 42);
  x.quadraticCurveTo(158, 55, 140, 62);
  x.closePath();
  x.fill();
  x.strokeStyle = '#64b5f6'; x.lineWidth = 1.5; x.stroke();

  // Wing feather details
  x.strokeStyle = 'rgba(100,181,246,0.5)'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(18, 38); x.quadraticCurveTo(25, 48, 32, 52); x.stroke();
  x.beginPath(); x.moveTo(12, 45); x.quadraticCurveTo(22, 52, 28, 58); x.stroke();
  x.beginPath(); x.moveTo(142, 38); x.quadraticCurveTo(135, 48, 128, 52); x.stroke();
  x.beginPath(); x.moveTo(148, 45); x.quadraticCurveTo(138, 52, 132, 58); x.stroke();

  // ----- Body (same as goomba but purple-tinted) -----
  const bodyGrad = x.createRadialGradient(80, 90, 8, 80, 90, 38);
  bodyGrad.addColorStop(0, '#d4845a');
  bodyGrad.addColorStop(0.6, '#9b6040');
  bodyGrad.addColorStop(1, '#6a3828');
  x.beginPath(); x.ellipse(80, 90, 38, 34, 0, 0, Math.PI * 2); x.fillStyle = bodyGrad; x.fill();

  // Cap — reddish-brown
  const capGrad = x.createRadialGradient(80, 55, 5, 80, 62, 45);
  capGrad.addColorStop(0, '#c0392b');
  capGrad.addColorStop(0.5, '#8b2018');
  capGrad.addColorStop(1, '#5c1510');
  x.beginPath(); x.ellipse(80, 58, 42, 32, 0, Math.PI, Math.PI * 2); x.fillStyle = capGrad; x.fill();
  x.beginPath(); x.ellipse(80, 58, 42, 7, 0, 0, Math.PI); x.fillStyle = '#5c1510'; x.fill();

  // Eyes — angry
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(68, 74, 9, 11, -0.15, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(92, 74, 9, 11, 0.15, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#d32f2f';
  x.beginPath(); x.arc(71, 76, 4.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(89, 76, 4.5, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#111';
  x.beginPath(); x.arc(72, 76, 2.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(88, 76, 2.5, 0, Math.PI * 2); x.fill();

  // Angry V eyebrows
  x.strokeStyle = '#5c1510'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(56, 66); x.lineTo(72, 62); x.stroke();
  x.beginPath(); x.moveTo(104, 66); x.lineTo(88, 62); x.stroke();

  // Mouth — snarl
  x.strokeStyle = '#3e1f0e'; x.lineWidth = 2;
  x.beginPath(); x.arc(80, 94, 8, 0.3, Math.PI - 0.3); x.stroke();
  x.fillStyle = '#fff';
  x.fillRect(75, 92, 4, 4);
  x.fillRect(82, 92, 4, 4);

  // Feet
  x.fillStyle = '#333';
  x.beginPath(); x.ellipse(64, 122, 12, 7, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(96, 122, 12, 7, 0, 0, Math.PI * 2); x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Bullet Bill ───
function createBulletBillTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Body — sleek black/dark cylinder
  const bodyGrad = x.createLinearGradient(10, 30, 10, 100);
  bodyGrad.addColorStop(0, '#444');
  bodyGrad.addColorStop(0.3, '#222');
  bodyGrad.addColorStop(0.7, '#111');
  bodyGrad.addColorStop(1, '#333');
  x.fillStyle = bodyGrad;
  x.beginPath();
  x.moveTo(20, 34);
  x.lineTo(100, 34);
  x.quadraticCurveTo(128, 64, 100, 94);
  x.lineTo(20, 94);
  x.lineTo(20, 34);
  x.closePath();
  x.fill();

  // Nose — rounded bullet tip
  const noseGrad = x.createRadialGradient(108, 64, 5, 108, 64, 30);
  noseGrad.addColorStop(0, '#555');
  noseGrad.addColorStop(1, '#111');
  x.fillStyle = noseGrad;
  x.beginPath();
  x.moveTo(100, 34);
  x.quadraticCurveTo(135, 44, 127, 64);
  x.quadraticCurveTo(135, 84, 100, 94);
  x.closePath();
  x.fill();

  // Rear band — brass/gold ring
  const bandGrad = x.createLinearGradient(12, 30, 12, 100);
  bandGrad.addColorStop(0, '#ffd54f');
  bandGrad.addColorStop(0.5, '#ff8f00');
  bandGrad.addColorStop(1, '#e65100');
  x.fillStyle = bandGrad;
  x.fillRect(12, 34, 14, 60);

  // Rear band highlight
  x.fillStyle = 'rgba(255,255,255,0.2)';
  x.fillRect(12, 34, 14, 10);

  // Arms — two white arm-like ovals
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(50, 34, 14, 5, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(50, 94, 14, 5, 0, 0, Math.PI * 2); x.fill();

  // Eye — menacing white circle with black
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(82, 58, 13, 15, 0.1, 0, Math.PI * 2); x.fill();
  // Pupil
  x.fillStyle = '#111';
  x.beginPath(); x.arc(86, 58, 7, 0, Math.PI * 2); x.fill();
  // Eye shine
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(89, 54, 3, 0, Math.PI * 2); x.fill();

  // Angry eyebrow
  x.fillStyle = '#222';
  x.beginPath();
  x.moveTo(68, 44);
  x.lineTo(96, 40);
  x.lineTo(96, 46);
  x.lineTo(68, 50);
  x.closePath();
  x.fill();

  // Mouth — evil grin
  x.fillStyle = '#333';
  x.beginPath();
  x.moveTo(74, 72);
  x.quadraticCurveTo(85, 82, 96, 72);
  x.quadraticCurveTo(85, 78, 74, 72);
  x.closePath();
  x.fill();

  // Exhaust flames at rear
  const flameGrad = x.createRadialGradient(5, 64, 2, 5, 64, 18);
  flameGrad.addColorStop(0, '#fff9c4');
  flameGrad.addColorStop(0.3, '#ff9800');
  flameGrad.addColorStop(0.7, '#f44336');
  flameGrad.addColorStop(1, 'rgba(244,67,54,0)');
  x.fillStyle = flameGrad;
  x.beginPath(); x.ellipse(5, 64, 12, 22, 0, 0, Math.PI * 2); x.fill();

  // Body sheen
  x.fillStyle = 'rgba(255,255,255,0.08)';
  x.fillRect(30, 34, 60, 15);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Bullet Bill Launcher ───
function createBulletLauncherTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Main cannon body — dark steel
  const bodyGrad = x.createLinearGradient(20, 0, 108, 0);
  bodyGrad.addColorStop(0, '#2c2c2c');
  bodyGrad.addColorStop(0.5, '#444');
  bodyGrad.addColorStop(1, '#2c2c2c');
  x.fillStyle = bodyGrad;
  x.fillRect(20, 8, 88, 120);

  // Barrel opening
  const barrelGrad = x.createRadialGradient(64, 20, 5, 64, 20, 30);
  barrelGrad.addColorStop(0, '#111');
  barrelGrad.addColorStop(1, '#333');
  x.fillStyle = barrelGrad;
  x.beginPath(); x.ellipse(64, 18, 34, 14, 0, 0, Math.PI * 2); x.fill();

  // Skull emblem
  x.fillStyle = '#ddd';
  x.beginPath(); x.ellipse(64, 65, 20, 18, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#2c2c2c';
  x.beginPath(); x.arc(56, 62, 5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(72, 62, 5, 0, Math.PI * 2); x.fill();
  x.fillRect(58, 74, 4, 6); x.fillRect(64, 74, 4, 6); x.fillRect(70, 74, 4, 6);

  // Metal bands
  x.fillStyle = '#555';
  x.fillRect(20, 40, 88, 6);
  x.fillRect(20, 90, 88, 6);

  // Rivets
  x.fillStyle = '#666';
  [26, 46, 80, 100].forEach(rx => {
    x.beginPath(); x.arc(rx, 43, 3, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(rx, 93, 3, 0, Math.PI * 2); x.fill();
  });

  // Edge highlight
  x.strokeStyle = '#555'; x.lineWidth = 2;
  x.strokeRect(20, 8, 88, 120);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Flat splat texture for death ───
function createSplatTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  const g = ctx.createRadialGradient(64, 100, 5, 64, 100, 55);
  g.addColorStop(0, '#6b3a1f');
  g.addColorStop(0.6, '#5a3420');
  g.addColorStop(1, 'rgba(62,31,14,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(64, 100, 55, 20, 0, 0, Math.PI * 2); ctx.fill();
  const tex = new THREE.CanvasTexture(ctx.canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const goombaTex = createGoombaTexture();
const spikeTex = createSpikeTexture();
const koopaTex = createKoopaTexture();
const koopaShellTex = createKoopaShellTexture();
const paraGoombaTex = createParaGoombaTexture();
const bulletBillTex = createBulletBillTexture();
const bulletLauncherTex = createBulletLauncherTexture();
const splatTex = createSplatTexture();

// PERF: Shared geometries per enemy type — avoids creating new PlaneGeometry per instance
const sharedGoombaGeo = new THREE.PlaneGeometry(config.playerSize, config.playerSize);
const sharedSpikeGeo = new THREE.PlaneGeometry(config.blockSize, config.blockSize);
const sharedKoopaGeo = new THREE.PlaneGeometry(config.playerSize * 1.15, config.playerSize * 1.15);
const sharedParaGoombaGeo = new THREE.PlaneGeometry(config.playerSize * 1.2, config.playerSize * 1.2);

// ══════════════════════════════════════════════
//  Spawn helpers
// ══════════════════════════════════════════════
const bs = config.blockSize;

export function spawnGoomba(scene, gx, gy, patrolRange) {
  patrolRange = patrolRange || 6;
  const size = config.playerSize * 1.0;
  // PERF: MeshBasicMaterial + shared geometry
  const mat = new THREE.MeshBasicMaterial({
    map: goombaTex, transparent: true, alphaTest: 0.3,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(sharedGoombaGeo, mat);
  const wx = gx * bs, wy = gy * bs;
  mesh.position.set(wx, wy, 0.12);
  mesh.castShadow = false; // PERF
  scene.add(mesh);

  enemies.push({
    type: 'goomba',
    mesh,
    x: wx, y: wy,
    velX: -0.06,
    velY: 0,
    width: size * 0.8,
    height: size * 0.8,
    alive: true,
    deathTimer: 0,
    patrolLeft: wx - patrolRange * bs,
    patrolRight: wx + patrolRange * bs,
    groundY: wy,
  });
}

export function spawnSpike(scene, gx, gy) {
  const w = bs * 1.0, h = bs * 1.0;
  // PERF: MeshBasicMaterial + shared geometry
  const mat = new THREE.MeshBasicMaterial({
    map: spikeTex, transparent: true, alphaTest: 0.2,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(sharedSpikeGeo, mat);
  mesh.position.set(gx * bs, gy * bs, 0.12);
  mesh.castShadow = false; // PERF
  scene.add(mesh);

  enemies.push({
    type: 'spike',
    mesh,
    x: gx * bs,
    y: gy * bs,
    width: w * 0.7,
    height: h * 0.7,
    alive: true,
  });
}

// ─── Koopa Troopa: faster patrol, stomp turns to sliding shell ───
export function spawnKoopa(scene, gx, gy, patrolRange) {
  patrolRange = patrolRange || 5;
  const size = config.playerSize * 1.15;
  // PERF: MeshBasicMaterial + shared geometry
  const mat = new THREE.MeshBasicMaterial({
    map: koopaTex, transparent: true, alphaTest: 0.3,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(sharedKoopaGeo, mat);
  const wx = gx * bs, wy = gy * bs;
  mesh.position.set(wx, wy, 0.12);
  mesh.castShadow = false; // PERF
  scene.add(mesh);

  enemies.push({
    type: 'koopa',
    mesh,
    x: wx, y: wy,
    velX: -0.09,  // Faster than goomba!
    velY: 0,
    width: size * 0.75,
    height: size * 0.85,
    alive: true,
    deathTimer: 0,
    patrolLeft: wx - patrolRange * bs,
    patrolRight: wx + patrolRange * bs,
    groundY: wy,
    isShell: false,
    shellTimer: 0,
  });
}

// ─── ParaGoomba: flying enemy that swoops in sine waves ───
export function spawnParaGoomba(scene, gx, gy, patrolRange) {
  patrolRange = patrolRange || 6;
  const size = config.playerSize * 1.2;
  // PERF: MeshBasicMaterial + shared geometry
  const mat = new THREE.MeshBasicMaterial({
    map: paraGoombaTex, transparent: true, alphaTest: 0.3,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(sharedParaGoombaGeo, mat);
  const wx = gx * bs, wy = gy * bs;
  mesh.position.set(wx, wy, 0.14);
  mesh.castShadow = false; // PERF
  scene.add(mesh);

  enemies.push({
    type: 'paragoomba',
    mesh,
    x: wx, y: wy,
    baseY: wy,
    velX: -0.07,
    velY: 0,
    width: size * 0.65,
    height: size * 0.65,
    alive: true,
    deathTimer: 0,
    patrolLeft: wx - patrolRange * bs,
    patrolRight: wx + patrolRange * bs,
    groundY: wy,
    flyPhase: Math.random() * Math.PI * 2,
    swoopAmplitude: 2.5 + Math.random() * 1.5,
    swoopFreq: 1.8 + Math.random() * 0.8,
  });
}

// ─── Bullet Bill Launcher: places a cannon that periodically fires bullets ───
const bulletLaunchers = [];

export function spawnBulletLauncher(scene, gx, gy) {
  const w = bs * 1.0, h = bs * 1.5;
  const geo = new THREE.PlaneGeometry(w, h);
  const mat = new THREE.MeshBasicMaterial({
    map: bulletLauncherTex, transparent: true, alphaTest: 0.2,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(gx * bs, gy * bs + h * 0.15, 0.10);
  mesh.castShadow = false; // PERF
  scene.add(mesh);

  // Launcher doesn't go into enemies array — it's a spawner
  bulletLaunchers.push({
    mesh,
    x: gx * bs,
    y: gy * bs + h * 0.5,
    fireTimer: 2 + Math.random() * 2,
    flashTimer: 0, // PERF: timer-based flash
    fireInterval: 3.5 + Math.random() * 1.5,
    lastPlayerX: 0,
  });
}

function fireBullet(scene, launcherX, launcherY, direction) {
  const size = config.playerSize * 1.1;
  const geo = new THREE.PlaneGeometry(size * 1.4, size);
  const mat = new THREE.MeshBasicMaterial({
    map: bulletBillTex, transparent: true, alphaTest: 0.3,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(launcherX, launcherY, 0.13);
  mesh.castShadow = false; // PERF
  if (direction > 0) mesh.scale.x = -1; // Face right
  scene.add(mesh);

  enemies.push({
    type: 'bulletbill',
    mesh,
    x: launcherX,
    y: launcherY,
    velX: direction * 0.18,  // Fast!
    velY: 0,
    width: size * 1.0,
    height: size * 0.7,
    alive: true,
    deathTimer: 0,
    spawnX: launcherX,
  });
}

// ══════════════════════════════════════════════
//  Update enemies each frame
// ══════════════════════════════════════════════
export function updateEnemies(elapsed, scene, playerX, dt) {
  const time = elapsed;
  const timeScale = dt * 60; // 1.0 at 60fps
  _moduleDt = dt; // Store for checkEnemyCollisions

  // Update bullet launchers
  for (let li = 0; li < bulletLaunchers.length; li++) {
    const launcher = bulletLaunchers[li];
    // PERF: Skip launcher updates if very far from player
    if (playerX !== undefined && Math.abs(launcher.x - playerX) > CULL_DISTANCE) continue;

    // PERF: Timer-based cannon flash (replaces setTimeout)
    if (launcher.flashTimer > 0) {
      launcher.flashTimer -= dt;
      if (launcher.flashTimer <= 0) {
        launcher.mesh.material.color.setHex(0xffffff);
      }
    }

    launcher.fireTimer -= dt;
    if (launcher.fireTimer <= 0) {
      launcher.fireTimer = launcher.fireInterval;
      const dir = (playerX !== undefined && playerX > launcher.x) ? 1 : -1;
      fireBullet(scene, launcher.x, launcher.y, dir);
      // PERF: Timer-based flash instead of setTimeout + new Color
      launcher.mesh.material.color.setHex(0xff6600);
      launcher.flashTimer = 0.15;
    }
  }

  for (let ei = 0; ei < enemies.length; ei++) {
    const e = enemies[ei];
    if (!e.alive) {
      // Death animation for stomped enemies
      if ((e.type === 'goomba' || e.type === 'paragoomba') && e.deathTimer > 0) {
        e.deathTimer -= dt;
        if (e.deathTimer <= 0) {
          scene.remove(e.mesh);
          e.mesh.geometry.dispose();
          e.mesh.material.dispose();
          e.removed = true;
        } else {
          // Flatten animation
          e.mesh.scale.y = Math.max(0.05, e.deathTimer / 0.4);
          e.mesh.position.y = e.groundY - (1 - e.deathTimer / 0.4) * e.height * 0.3;
        }
      }
      // Koopa shell death (popped out of screen)
      if (e.type === 'koopa' && e.deathTimer > 0) {
        e.deathTimer -= dt;
        if (e.deathTimer <= 0) {
          scene.remove(e.mesh);
          e.mesh.geometry.dispose();
          e.mesh.material.dispose();
          e.removed = true;
        } else if (!e.isShell) {
          e.mesh.scale.y = Math.max(0.05, e.deathTimer / 0.4);
          e.mesh.position.y = e.groundY - (1 - e.deathTimer / 0.4) * e.height * 0.3;
        }
      }
      // Bullet bill explosion
      if (e.type === 'bulletbill' && e.deathTimer > 0) {
        e.deathTimer -= dt;
        const t = e.deathTimer / 0.3;
        e.mesh.scale.set(1 + (1 - t) * 2, 1 + (1 - t) * 2, 1);
        e.mesh.material.opacity = t;
        if (e.deathTimer <= 0) {
          scene.remove(e.mesh);
          e.mesh.geometry.dispose();
          e.mesh.material.dispose();
          e.removed = true;
        }
      }
      continue;
    }

    // PERF: Distance-based culling — skip full AI for far-away enemies
    const enemyX = e.type === 'spike' ? e.mesh.position.x : e.x;
    if (playerX !== undefined && Math.abs(enemyX - playerX) > CULL_DISTANCE) {
      e.mesh.visible = false;
      continue;
    }
    e.mesh.visible = true;

    if (e.type === 'goomba') {
      // ── Goomba AI: patrol with gravity (DELTA-TIME) ──
      e.velY += config.gravity * timeScale;
      if (e.velY < config.maxFallSpeed) e.velY = config.maxFallSpeed;
      e.x += e.velX * timeScale;
      e.y += e.velY * timeScale;

      let onGround = false;
      const eHalf = e.width / 2;
      const eBottom = e.y - e.height / 2;
      const eTop = e.y + e.height / 2;
      const eLeft = e.x - eHalf;
      const eRight = e.x + eHalf;

      // PERF: Spatial hash — only check nearby platforms instead of all
      const nearPlats = getNearbyPlatforms(e.x, e.y, eHalf + 1, e.height / 2 + 1);
      for (let pi = 0; pi < nearPlats.length; pi++) {
        const p = nearPlats[pi];
        const pl = p.x - p.width / 2, pr = p.x + p.width / 2;
        const pb = p.y - p.height / 2, pt = p.y + p.height / 2;
        if (eRight > pl && eLeft < pr && eTop > pb && eBottom < pt) {
          if (e.velY <= 0) {
            e.y = pt + e.height / 2;
            e.velY = 0;
            e.groundY = e.y;
            onGround = true;
          }
        }
      }

      if (e.x <= e.patrolLeft || e.x >= e.patrolRight) e.velX *= -1;
      e.mesh.scale.x = e.velX > 0 ? -1 : 1;
      e.mesh.position.set(e.x, e.y + Math.abs(Math.sin(time * 8 + e.x)) * 0.06, 0.12);
      if (e.y < -10) { e.alive = false; e.removed = true; scene.remove(e.mesh); }

    } else if (e.type === 'spike') {
      // ── Spike: static with pulsing opacity (MeshBasicMaterial has no emissive) ──
      e.mesh.material.opacity = 0.85 + 0.15 * Math.abs(Math.sin(time * 3 + e.x));
      e.mesh.position.y = e.y + Math.sin(time * 2) * 0.04;

    } else if (e.type === 'koopa') {
      // ── Koopa Troopa AI ──
      if (e.isShell) {
        // Sliding shell — moves fast in one direction, bounces off walls
        e.x += e.velX * timeScale;
        e.velY += config.gravity * timeScale;
        if (e.velY < config.maxFallSpeed) e.velY = config.maxFallSpeed;
        e.y += e.velY * timeScale;

        // Ground collision
        // PERF: Spatial hash for shell collision
        const shellPlats = getNearbyPlatforms(e.x, e.y, e.width / 2 + 1, e.height / 2 + 1);
        for (let pi = 0; pi < shellPlats.length; pi++) {
          const p = shellPlats[pi];
          const pl = p.x - p.width / 2, pr = p.x + p.width / 2;
          const pb = p.y - p.height / 2, pt = p.y + p.height / 2;
          const eL = e.x - e.width / 2, eR = e.x + e.width / 2;
          const eB = e.y - e.height / 2, eT = e.y + e.height / 2;
          if (eR > pl && eL < pr && eT > pb && eB < pt) {
            if (e.velY <= 0) { e.y = pt + e.height / 2; e.velY = 0; }
            // Wall bounce
            const overlapL = eR - pl, overlapR = pr - eL;
            if (Math.min(overlapL, overlapR) < e.height * 0.5) {
              e.velX *= -1;
            }
          }
        }

        // Shell timer: returns to koopa after a while
        e.shellTimer -= dt;
        if (e.shellTimer <= 0) {
          e.isShell = false;
          e.velX = e.velX > 0 ? -0.09 : 0.09;  // Reset to normal speed
          e.mesh.material.map = koopaTex;
          e.mesh.material.needsUpdate = true;
          const size = config.playerSize * 1.15;
          e.mesh.geometry.dispose();
          e.mesh.geometry = new THREE.PlaneGeometry(size, size);
        }

        // Spin animation
        e.mesh.rotation.z += e.velX * 5 * timeScale;
        e.mesh.position.set(e.x, e.y, 0.12);

        // Remove if fell off map
        if (e.y < -10) { e.alive = false; e.removed = true; scene.remove(e.mesh); }
      } else {
        // Normal koopa patrol
        e.velY += config.gravity * timeScale;
        if (e.velY < config.maxFallSpeed) e.velY = config.maxFallSpeed;
        e.x += e.velX * timeScale;
        e.y += e.velY * timeScale;

        // PERF: Spatial hash for koopa collision
        const koopPlats = getNearbyPlatforms(e.x, e.y, e.width / 2 + 1, e.height / 2 + 1);
        for (let pi = 0; pi < koopPlats.length; pi++) {
          const p = koopPlats[pi];
          const pl = p.x - p.width / 2, pr = p.x + p.width / 2;
          const pb = p.y - p.height / 2, pt = p.y + p.height / 2;
          const eL = e.x - e.width / 2, eR = e.x + e.width / 2;
          const eB = e.y - e.height / 2, eT = e.y + e.height / 2;
          if (eR > pl && eL < pr && eT > pb && eB < pt) {
            if (e.velY <= 0) { e.y = pt + e.height / 2; e.velY = 0; e.groundY = e.y; }
          }
        }

        if (e.x <= e.patrolLeft || e.x >= e.patrolRight) e.velX *= -1;
        e.mesh.scale.x = e.velX > 0 ? -1 : 1;
        // Koopa has a more energetic bob
        e.mesh.position.set(e.x, e.y + Math.abs(Math.sin(time * 10 + e.x * 2)) * 0.08, 0.12);
        if (e.y < -10) { e.alive = false; e.removed = true; scene.remove(e.mesh); }
      }

    } else if (e.type === 'paragoomba') {
      // ── ParaGoomba AI: flying sine-wave swoop ──
      e.flyPhase += dt * e.swoopFreq;
      e.x += e.velX * timeScale;
      e.y = e.baseY + Math.sin(e.flyPhase) * e.swoopAmplitude;

      if (e.x <= e.patrolLeft || e.x >= e.patrolRight) e.velX *= -1;
      e.mesh.scale.x = e.velX > 0 ? -1 : 1;

      // Wing flap animation — scale Y slightly
      const wingFlap = 1 + Math.sin(time * 14 + e.x) * 0.06;
      e.mesh.scale.y = wingFlap;

      e.mesh.position.set(e.x, e.y, 0.14);
      if (e.y < -10) { e.alive = false; e.removed = true; scene.remove(e.mesh); }

    } else if (e.type === 'bulletbill') {
      // ── Bullet Bill: fast straight-line flyer ──
      e.x += e.velX * timeScale;
      e.mesh.position.set(e.x, e.y, 0.13);

      // Pulse opacity to simulate thruster glow (no emissive in MeshBasicMaterial)
      e.mesh.material.opacity = 0.85 + 0.15 * Math.abs(Math.sin(time * 12 + e.x));

      // Remove if too far from spawn point
      if (Math.abs(e.x - e.spawnX) > 60) {
        e.alive = false; e.removed = true;
        scene.remove(e.mesh);
        e.mesh.geometry.dispose();
        e.mesh.material.dispose();
      }
    }
  }

  // Clean up removed enemies
  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i].removed) enemies.splice(i, 1);
  }

  // Update death particles
  updateDeathParticles(scene);
}

// ══════════════════════════════════════════════
//  Player ↔ Enemy collision
// ══════════════════════════════════════════════
export function checkEnemyCollisions(playerX, playerY, playerVelY, scene) {
  if (invincibleTimer > 0) {
    invincibleTimer -= _moduleDt;
    return { hit: false, stomped: false, bounce: false };
  }

  const pH = config.playerSize / 2;
  const pL = playerX - pH, pR = playerX + pH;
  const pB = playerY - pH, pT = playerY + pH;

  for (const e of enemies) {
    if (!e.alive) continue;

    const ex = e.type === 'spike' ? e.mesh.position.x : e.x;
    const ey = e.type === 'spike' ? e.mesh.position.y : e.y;
    const eL = ex - e.width / 2;
    const eR = ex + e.width / 2;
    const eB = ey - e.height / 2;
    const eT = ey + e.height / 2;

    if (pR > eL && pL < eR && pT > eB && pB < eT) {
      if (e.type === 'goomba') {
        if (playerVelY < 0 && pB > eB + e.height * 0.2) {
          killGoomba(e, scene);
          return { hit: false, stomped: true, bounce: true };
        } else {
          return takeDamage();
        }

      } else if (e.type === 'spike') {
        return takeDamage();

      } else if (e.type === 'koopa') {
        if (playerVelY < 0 && pB > eB + e.height * 0.2) {
          if (e.isShell) {
            // Stomp a moving shell — stop it or kill it
            if (Math.abs(e.velX) > 0.1) {
              // Shell is moving — stop it
              e.velX = 0;
              return { hit: false, stomped: true, bounce: true };
            } else {
              // Shell is stopped — kick it!
              e.velX = (playerX < e.x) ? 0.25 : -0.25;
              return { hit: false, stomped: true, bounce: true };
            }
          } else {
            // Stomp koopa → turn into shell!
            turnKoopaToShell(e);
            return { hit: false, stomped: true, bounce: true };
          }
        } else {
          // Side collision
          if (e.isShell && Math.abs(e.velX) < 0.01) {
            // Kick a stopped shell sideways
            e.velX = (playerX < e.x) ? 0.25 : -0.25;
            invincibleTimer = 0.3;
            return { hit: false, stomped: false, bounce: false };
          }
          return takeDamage();
        }

      } else if (e.type === 'paragoomba') {
        if (playerVelY < 0 && pB > eB + e.height * 0.15) {
          // Stomp — turns into a regular goomba on ground
          killParaGoomba(e, scene);
          return { hit: false, stomped: true, bounce: true };
        } else {
          return takeDamage();
        }

      } else if (e.type === 'bulletbill') {
        if (playerVelY < 0 && pB > eB + e.height * 0.25) {
          // Stomp bullet bill — destroy it!
          killBulletBill(e, scene);
          return { hit: false, stomped: true, bounce: true };
        } else {
          return takeDamage();
        }
      }
    }
  }

  return { hit: false, stomped: false, bounce: false };
}

function killGoomba(e, scene) {
  e.alive = false;
  e.deathTimer = 0.4;
  e.mesh.material.map = splatTex;
  e.mesh.material.needsUpdate = true;
  spawnDeathParticles(scene, e.x, e.y);
}

function turnKoopaToShell(e) {
  e.isShell = true;
  e.shellTimer = 8; // Shell reverts after 8 seconds
  e.velX = 0; // Shell starts stationary
  // Swap texture to shell
  e.mesh.material.map = koopaShellTex;
  e.mesh.material.needsUpdate = true;
  // Make mesh smaller (shell is compact)
  const shellSize = config.playerSize * 0.8;
  e.mesh.geometry.dispose();
  e.mesh.geometry = new THREE.PlaneGeometry(shellSize, shellSize * 0.7);
  e.width = shellSize * 0.7;
  e.height = shellSize * 0.6;
}

function killParaGoomba(e, scene) {
  e.alive = false;
  e.deathTimer = 0.4;
  e.mesh.material.map = splatTex;
  e.mesh.material.needsUpdate = true;
  spawnDeathParticles(scene, e.x, e.y);
}

function killBulletBill(e, scene) {
  e.alive = false;
  e.deathTimer = 0.3;
  e.mesh.material.transparent = true;
  spawnDeathParticles(scene, e.x, e.y, '#ff6600');
  spawnDeathParticles(scene, e.x, e.y, '#ffcc00');
}

function takeDamage() {
  playerLives--;
  invincibleTimer = 1.5; // i-frames
  return { hit: true, stomped: false, bounce: false, lives: playerLives };
}

// ══════════════════════════════════════════════
//  Death particles (brown poof or colored)
// ══════════════════════════════════════════════
function spawnDeathParticles(scene, x, y, colorStr) {
  // PERF: Reduced death particles from 10 to 6
  for (let i = 0; i < 6; i++) {
    const size = 0.15 + Math.random() * 0.2;
    const geo = new THREE.PlaneGeometry(size, size);
    let color;
    if (colorStr) {
      color = new THREE.Color(colorStr);
    } else {
      color = new THREE.Color().setHSL(0.07, 0.6, 0.3 + Math.random() * 0.3);
    }
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 1.0,
      depthWrite: false, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, 0.2);
    scene.add(mesh);
    const angle = (i / 6) * Math.PI * 2 + Math.random() * 0.5;
    deathParticles.push({
      mesh, life: 0.6,
      vx: Math.cos(angle) * (0.05 + Math.random() * 0.08),
      vy: Math.sin(angle) * 0.06 + 0.08,
    });
  }
}

function updateDeathParticles(scene) {
  const timeScale = _moduleDt * 60;
  for (let i = deathParticles.length - 1; i >= 0; i--) {
    const p = deathParticles[i];
    p.life -= _moduleDt;
    p.mesh.position.x += p.vx * timeScale;
    p.mesh.position.y += p.vy * timeScale;
    p.vy -= 0.004 * timeScale; // gravity on particles
    p.mesh.material.opacity = Math.max(0, p.life / 0.6);
    const s = p.life / 0.6;
    p.mesh.scale.set(s, s, 1);

    if (p.life <= 0) {
      scene.remove(p.mesh);
      p.mesh.geometry.dispose();
      p.mesh.material.dispose();
      deathParticles.splice(i, 1);
    }
  }
}

// ── Player blink during invincibility ──
export function getInvincibleTimer() { return invincibleTimer; }

// ── Kill enemy by fireball (called from fireball.js via main.js) ──
export function killEnemyByFireball(e, scene) {
  if (!e.alive) return;
  if (e.type === 'goomba' || e.type === 'paragoomba') {
    e.alive = false;
    e.deathTimer = 0.4;
    e.mesh.material.map = splatTex;
    e.mesh.material.needsUpdate = true;
    spawnDeathParticles(scene, e.x, e.y, '#ff6600');
  } else if (e.type === 'koopa') {
    if (e.isShell) {
      // Destroy shell
      e.alive = false;
      e.deathTimer = 0.3;
      spawnDeathParticles(scene, e.x, e.y, '#4caf50');
    } else {
      // Turn to shell
      e.isShell = true;
      e.shellTimer = 8;
      e.velX = 0;
      e.mesh.material.map = koopaShellTex;
      e.mesh.material.needsUpdate = true;
      const shellSize = config.playerSize * 0.8;
      e.mesh.geometry.dispose();
      e.mesh.geometry = new THREE.PlaneGeometry(shellSize, shellSize * 0.7);
      e.width = shellSize * 0.7;
      e.height = shellSize * 0.6;
    }
  } else if (e.type === 'bulletbill') {
    e.alive = false;
    e.deathTimer = 0.3;
    e.mesh.material.transparent = true;
    spawnDeathParticles(scene, e.x, e.y, '#ff6600');
    spawnDeathParticles(scene, e.x, e.y, '#ffcc00');
  }
}
