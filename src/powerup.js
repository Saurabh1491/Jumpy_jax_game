import * as THREE from 'three';
import { config } from './config.js';
import { placeCoin } from './coin.js';

// ══════════════════════════════════════════════════════════
//  POWER-UP SYSTEM
//
//  Items that pop out of mystery blocks:
//    FIRE_FLOWER  — grants fireball ability
//    STAR_POWER   — temporary invincibility + speed boost
//    HEART        — restores one life
//    COIN_BURST   — showers 5 bonus coins
//    MEGA_MUSHROOM — doubles player size temporarily
// ══════════════════════════════════════════════════════════

const powerups = [];
const popupTexts = [];
let hasFire = false;
let fireTimer = 0; // duration of fire ability
let starTimer = 0;
let megaTimer = 0;

const FIRE_DURATION = 30;   // 30 seconds of fire power
const STAR_DURATION = 10;   // 10 seconds of invincibility
const MEGA_DURATION = 12;

// DELTA-TIME: Module-level dt/timeScale for nested functions
let _dt = 1/60;
let _timeScale = 1;

export function hasFirePower() { return hasFire && fireTimer > 0; }
export function getStarTimer() { return starTimer; }
export function getMegaTimer() { return megaTimer; }

// ─── Canvas texture: Fire Flower ───
function createFireFlowerTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Flower pot / stem
  const stemGrad = x.createLinearGradient(60, 72, 68, 120);
  stemGrad.addColorStop(0, '#4caf50');
  stemGrad.addColorStop(1, '#2e7d32');
  x.fillStyle = stemGrad;
  x.fillRect(58, 72, 12, 48);

  // Leaves
  x.fillStyle = '#43a047';
  x.beginPath(); x.ellipse(50, 90, 14, 6, -0.4, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#388e3c';
  x.beginPath(); x.ellipse(78, 96, 14, 6, 0.4, 0, Math.PI * 2); x.fill();

  // Flower center — white with eyes
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(64, 44, 16, 0, Math.PI * 2); x.fill();
  // Eyes
  x.fillStyle = '#111';
  x.beginPath(); x.arc(58, 42, 3.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(70, 42, 3.5, 0, Math.PI * 2); x.fill();
  // Eye shine
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(59, 40, 1.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(71, 40, 1.5, 0, Math.PI * 2); x.fill();

  // Petals — vibrant orange-red fire colors
  const petalColors = ['#ff5722', '#ff9800', '#ff5722', '#ff9800', '#ff5722'];
  const petalAngles = [0, 1.256, 2.513, 3.769, 5.026]; // 5 petals evenly spaced
  petalAngles.forEach((angle, i) => {
    const px = 64 + Math.cos(angle) * 24;
    const py = 44 + Math.sin(angle) * 24;
    const pGrad = x.createRadialGradient(px, py, 2, px, py, 14);
    pGrad.addColorStop(0, '#ffeb3b');
    pGrad.addColorStop(0.5, petalColors[i]);
    pGrad.addColorStop(1, '#d32f2f');
    x.fillStyle = pGrad;
    x.beginPath(); x.ellipse(px, py, 14, 11, angle, 0, Math.PI * 2); x.fill();
  });

  // Re-draw center on top
  const centerGrad = x.createRadialGradient(64, 44, 2, 64, 44, 16);
  centerGrad.addColorStop(0, '#fff9c4');
  centerGrad.addColorStop(1, '#fff');
  x.fillStyle = centerGrad;
  x.beginPath(); x.arc(64, 44, 14, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#111';
  x.beginPath(); x.arc(58, 42, 3, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(70, 42, 3, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(59, 40, 1.2, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(71, 40, 1.2, 0, Math.PI * 2); x.fill();

  // Glow
  const glow = x.createRadialGradient(64, 44, 10, 64, 44, 50);
  glow.addColorStop(0, 'rgba(255,152,0,0.15)');
  glow.addColorStop(1, 'rgba(255,87,34,0)');
  x.fillStyle = glow;
  x.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false; // PERF
  tex.minFilter = THREE.LinearFilter; // PERF
  return tex;
}

// ─── Canvas texture: Star Power ───
function createStarTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Outer glow
  const glow = x.createRadialGradient(64, 64, 5, 64, 64, 60);
  glow.addColorStop(0, 'rgba(255,235,59,0.5)');
  glow.addColorStop(0.5, 'rgba(255,193,7,0.2)');
  glow.addColorStop(1, 'rgba(255,152,0,0)');
  x.fillStyle = glow;
  x.fillRect(0, 0, s, s);

  // Star shape
  x.save();
  x.translate(64, 64);
  x.beginPath();
  const spikes = 5;
  const outer = 42, inner = 18;
  for (let i = 0; i < spikes * 2; i++) {
    const rad = (i * Math.PI) / spikes - Math.PI / 2;
    const dist = i % 2 === 0 ? outer : inner;
    if (i === 0) x.moveTo(Math.cos(rad) * dist, Math.sin(rad) * dist);
    else x.lineTo(Math.cos(rad) * dist, Math.sin(rad) * dist);
  }
  x.closePath();

  const starGrad = x.createRadialGradient(0, -10, 5, 0, 0, 42);
  starGrad.addColorStop(0, '#fff9c4');
  starGrad.addColorStop(0.3, '#ffeb3b');
  starGrad.addColorStop(0.6, '#ffc107');
  starGrad.addColorStop(1, '#ff8f00');
  x.fillStyle = starGrad;
  x.fill();

  // Star outline
  x.strokeStyle = '#e65100';
  x.lineWidth = 2.5;
  x.stroke();
  x.restore();

  // Eyes on star
  x.fillStyle = '#111';
  x.beginPath(); x.arc(56, 58, 4, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(72, 58, 4, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(57, 56, 1.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(73, 56, 1.5, 0, Math.PI * 2); x.fill();

  // Smile
  x.strokeStyle = '#111'; x.lineWidth = 2;
  x.beginPath(); x.arc(64, 64, 8, 0.2, Math.PI - 0.2); x.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false; // PERF
  tex.minFilter = THREE.LinearFilter; // PERF
  return tex;
}

// ─── Canvas texture: Heart ───
function createHeartTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Glow
  const glow = x.createRadialGradient(64, 64, 5, 64, 64, 55);
  glow.addColorStop(0, 'rgba(244,67,54,0.3)');
  glow.addColorStop(1, 'rgba(244,67,54,0)');
  x.fillStyle = glow;
  x.fillRect(0, 0, s, s);

  // Heart shape
  x.save();
  x.translate(64, 68);
  x.beginPath();
  x.moveTo(0, 25);
  x.bezierCurveTo(-5, 15, -40, 0, -40, -20);
  x.bezierCurveTo(-40, -38, -20, -44, 0, -28);
  x.bezierCurveTo(20, -44, 40, -38, 40, -20);
  x.bezierCurveTo(40, 0, 5, 15, 0, 25);
  x.closePath();

  const heartGrad = x.createRadialGradient(-10, -20, 5, 0, -10, 45);
  heartGrad.addColorStop(0, '#ff8a80');
  heartGrad.addColorStop(0.3, '#f44336');
  heartGrad.addColorStop(0.7, '#d32f2f');
  heartGrad.addColorStop(1, '#b71c1c');
  x.fillStyle = heartGrad;
  x.fill();
  x.strokeStyle = '#b71c1c';
  x.lineWidth = 2;
  x.stroke();
  x.restore();

  // Shine highlight
  x.fillStyle = 'rgba(255,255,255,0.4)';
  x.beginPath(); x.ellipse(48, 46, 10, 8, -0.5, 0, Math.PI * 2); x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false; // PERF
  tex.minFilter = THREE.LinearFilter; // PERF
  return tex;
}

// ─── Canvas texture: Mega Mushroom ───
function createMegaMushroomTexture() {
  const s = 128, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Stem
  const stemGrad = x.createLinearGradient(44, 70, 84, 115);
  stemGrad.addColorStop(0, '#fff9c4');
  stemGrad.addColorStop(1, '#ffe082');
  x.fillStyle = stemGrad;
  x.beginPath();
  x.moveTo(44, 70); x.lineTo(40, 115); x.lineTo(88, 115); x.lineTo(84, 70);
  x.closePath(); x.fill();

  // Cap
  const capGrad = x.createRadialGradient(64, 35, 5, 64, 45, 50);
  capGrad.addColorStop(0, '#7b1fa2');
  capGrad.addColorStop(0.5, '#6a1b9a');
  capGrad.addColorStop(1, '#4a148c');
  x.fillStyle = capGrad;
  x.beginPath(); x.ellipse(64, 45, 52, 38, 0, Math.PI, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(64, 45, 52, 10, 0, 0, Math.PI); x.fillStyle = '#4a148c'; x.fill();

  // Cap spots
  x.fillStyle = '#e1bee7';
  x.beginPath(); x.ellipse(40, 30, 14, 12, -0.2, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(80, 28, 12, 10, 0.2, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(64, 18, 10, 9, 0, 0, Math.PI * 2); x.fill();

  // Eyes
  x.fillStyle = '#fff';
  x.beginPath(); x.ellipse(52, 62, 10, 12, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(76, 62, 10, 12, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#111';
  x.beginPath(); x.arc(55, 64, 5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(73, 64, 5, 0, Math.PI * 2); x.fill();

  // Glow
  const glw = x.createRadialGradient(64, 50, 10, 64, 50, 55);
  glw.addColorStop(0, 'rgba(156,39,176,0.15)');
  glw.addColorStop(1, 'rgba(156,39,176,0)');
  x.fillStyle = glw;
  x.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false; // PERF
  tex.minFilter = THREE.LinearFilter; // PERF
  return tex;
}

const fireFlowerTex = createFireFlowerTexture();
const starTex = createStarTexture();
const heartTex = createHeartTexture();
const megaMushroomTex = createMegaMushroomTexture();

const bs = config.blockSize;

// ── Power-up type distribution per block type ──
// M (gold) → heart, coin_burst
// N (neon) → fire_flower, Star
// O (rune) → mega_mushroom, star, fire_flower
function getRandomPowerup(blockType) {
  const r = Math.random();
  if (blockType === 'M') {
    if (r < 0.45) return 'heart';
    if (r < 0.75) return 'coin_burst';
    return 'fire_flower';
  } else if (blockType === 'N') {
    if (r < 0.45) return 'fire_flower';
    if (r < 0.80) return 'star';
    return 'heart';
  } else {
    // 'O' rune blocks
    if (r < 0.35) return 'mega_mushroom';
    if (r < 0.65) return 'star';
    if (r < 0.85) return 'fire_flower';
    return 'coin_burst';
  }
}

// ══════════════════════════════════════════════
//  Spawn a power-up from a mystery block
// ══════════════════════════════════════════════
export function spawnPowerup(scene, worldX, worldY, blockType) {
  const puType = getRandomPowerup(blockType || 'M');

  if (puType === 'coin_burst') {
    // Immediately spawn coins around the block
    for (let i = 0; i < 5; i++) {
      const cx = worldX + (Math.random() - 0.5) * 4;
      const cy = worldY + 1.5 + Math.random() * 2;
      placeCoin(scene, cx, cy);
    }
    spawnPopupText(scene, worldX, worldY + 1, '💰 COINS!', '#ffd700');
    return;
  }

  let tex, size, emissive;
  if (puType === 'fire_flower') {
    tex = fireFlowerTex; size = 1.0; emissive = 0x993300;
  } else if (puType === 'star') {
    tex = starTex; size = 1.0; emissive = 0x997700;
  } else if (puType === 'heart') {
    tex = heartTex; size = 0.9; emissive = 0x990000;
  } else if (puType === 'mega_mushroom') {
    tex = megaMushroomTex; size = 1.1; emissive = 0x550088;
  }

  const geo = new THREE.PlaneGeometry(size, size);
  // PERF: MeshBasicMaterial replaces MeshStandardMaterial
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, alphaTest: 0.2,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(worldX, worldY + 0.5, 0.18);
  scene.add(mesh);

  powerups.push({
    type: puType,
    mesh,
    x: worldX,
    y: worldY + 0.5,
    velY: 0.15,  // Pop up from block
    velX: 0,
    baseY: worldY,
    alive: true,
    popPhase: 0,
    collected: false,
    bobPhase: Math.random() * Math.PI * 2,
  });
}

// ══════════════════════════════════════════════
//  Update power-ups each frame
// ══════════════════════════════════════════════
export function updatePowerups(elapsed, scene, dt) {
  const time = elapsed;
  const timeScale = dt * 60;
  _dt = dt; _timeScale = timeScale; // Store for nested functions

  // PERF: for loop instead of forEach
  for (let pi = 0; pi < powerups.length; pi++) {
    const pu = powerups[pi];
    if (!pu.alive) continue;

    // Pop-up animation first
    if (pu.popPhase < 1) {
      pu.popPhase += 0.03 * timeScale;
      pu.y = pu.baseY + pu.popPhase * 2.5;
      pu.mesh.position.y = pu.y;
      pu.mesh.material.opacity = Math.min(1, pu.popPhase * 2);
      const sc = Math.min(1, pu.popPhase * 1.5);
      pu.mesh.scale.set(sc, sc, 1);
      continue;
    }

    // Bob and scale pulse (replaces emissive glow)
    pu.bobPhase += 0.04 * timeScale;
    pu.mesh.position.y = pu.y + Math.sin(pu.bobPhase) * 0.15;

    // Gentle scale pulse
    const pulse = 1 + Math.sin(time * 3 + pu.x) * 0.05;
    pu.mesh.scale.set(pulse, pulse, 1);

    // Star spins
    if (pu.type === 'star') {
      pu.mesh.rotation.z = Math.sin(time * 2) * 0.15;
    }
  }

  // Update timers
  if (fireTimer > 0) fireTimer -= dt;
  if (fireTimer <= 0) hasFire = false;
  if (starTimer > 0) starTimer -= dt;
  if (megaTimer > 0) megaTimer -= dt;

  // Update popup texts
  updatePopupTexts(scene);
}

// ══════════════════════════════════════════════
//  Check player collecting power-ups
// ══════════════════════════════════════════════
export function checkPowerupCollection(playerX, playerY, scene) {
  const pickupDist = config.playerSize * 0.7;
  let result = { collected: null, addLife: false, starPower: false, megaPower: false };

  for (const pu of powerups) {
    if (!pu.alive || pu.popPhase < 1) continue;

    const dx = playerX - pu.mesh.position.x;
    const dy = playerY - pu.mesh.position.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < pickupDist) {
      pu.alive = false;
      scene.remove(pu.mesh);
      pu.mesh.geometry.dispose();
      pu.mesh.material.dispose();

      if (pu.type === 'fire_flower') {
        hasFire = true;
        fireTimer = FIRE_DURATION;
        spawnPopupText(scene, pu.x, pu.y + 0.5, '🔥 FIRE POWER!', '#ff5722');
        spawnCollectParticles(scene, pu.x, pu.y, '#ff5722');
        result.collected = 'fire_flower';

      } else if (pu.type === 'star') {
        starTimer = STAR_DURATION;
        spawnPopupText(scene, pu.x, pu.y + 0.5, '⭐ STAR POWER!', '#ffc107');
        spawnCollectParticles(scene, pu.x, pu.y, '#ffd700');
        result.collected = 'star';
        result.starPower = true;

      } else if (pu.type === 'heart') {
        spawnPopupText(scene, pu.x, pu.y + 0.5, '❤️ +1 LIFE!', '#f44336');
        spawnCollectParticles(scene, pu.x, pu.y, '#f44336');
        result.collected = 'heart';
        result.addLife = true;

      } else if (pu.type === 'mega_mushroom') {
        megaTimer = MEGA_DURATION;
        spawnPopupText(scene, pu.x, pu.y + 0.5, '🍄 MEGA POWER!', '#9c27b0');
        spawnCollectParticles(scene, pu.x, pu.y, '#9c27b0');
        result.collected = 'mega_mushroom';
        result.megaPower = true;
      }
      break;
    }
  }

  // Clean up dead powerups
  for (let i = powerups.length - 1; i >= 0; i--) {
    if (!powerups[i].alive) powerups.splice(i, 1);
  }

  return result;
}

// ══════════════════════════════════════════════
//  Popup text floating up ("+1 LIFE!" etc)
// ══════════════════════════════════════════════
function spawnPopupText(scene, x, y, text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 512, 64);
  ctx.font = 'bold 36px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 4;
  ctx.strokeText(text, 256, 44);
  ctx.fillStyle = color;
  ctx.fillText(text, 256, 44);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(4, 0.5);
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, opacity: 1,
    depthWrite: false, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y + 1, 0.3);
  scene.add(mesh);

  popupTexts.push({ mesh, life: 2.0, vy: 0.03 });
}

function updatePopupTexts(scene) {
  for (let i = popupTexts.length - 1; i >= 0; i--) {
    const pt = popupTexts[i];
    pt.life -= _dt;
    pt.mesh.position.y += pt.vy * _timeScale;
    pt.mesh.material.opacity = Math.max(0, pt.life / 2.0);

    if (pt.life <= 0) {
      scene.remove(pt.mesh);
      pt.mesh.geometry.dispose();
      pt.mesh.material.dispose();
      popupTexts.splice(i, 1);
    }
  }
}

// Sparkle particles on collection — PERF: Reduced from 12 to 6
function spawnCollectParticles(scene, x, y, color) {
  for (let i = 0; i < 6; i++) {
    const size = 0.1 + Math.random() * 0.15;
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color), transparent: true, opacity: 1,
      depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, 0.25);
    scene.add(mesh);

    const angle = (i / 6) * Math.PI * 2;
    popupTexts.push({
      mesh,
      life: 0.5,
      vy: Math.sin(angle) * 0.08 + 0.04,
      vx: Math.cos(angle) * 0.06,
    });
  }
}

// Override popup update to handle particle vx
const _origUpdate = updatePopupTexts;
// We'll just include vx in the main loop inline

export function updateAllPowerupEffects(scene, dt) {
  const timeScale = dt * 60;
  for (let i = popupTexts.length - 1; i >= 0; i--) {
    const pt = popupTexts[i];
    pt.life -= dt;
    pt.mesh.position.y += (pt.vy || 0) * timeScale;
    pt.mesh.position.x += (pt.vx || 0) * timeScale;
    if (pt.vy && pt.vx) pt.vy -= 0.002 * timeScale; // gravity on particles
    pt.mesh.material.opacity = Math.max(0, Math.min(1, pt.life / 0.5));
    if (pt.vx) {
      const s = Math.max(0, pt.life / 0.5);
      pt.mesh.scale.set(s, s, 1);
    }

    if (pt.life <= 0) {
      scene.remove(pt.mesh);
      pt.mesh.geometry.dispose();
      pt.mesh.material.dispose();
      popupTexts.splice(i, 1);
    }
  }
}
