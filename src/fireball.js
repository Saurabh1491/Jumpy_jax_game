import * as THREE from 'three';
import { config } from './config.js';
import { platforms } from './level.js';

// ══════════════════════════════════════════════════════════
//  FIREBALL SYSTEM
//
//  When player has Fire Power:
//    Press X or F to shoot a fireball
//    Fireballs bounce along platforms
//    Fireballs destroy enemies on contact
//    Beautiful animated fire sprites with trailing particles
// ══════════════════════════════════════════════════════════

const fireballs = [];
const fireParticles = [];
let shootCooldown = 0;
let facingRight = true;

const MAX_FIREBALLS = 3;
const FIREBALL_SPEED = 0.3;
const FIREBALL_BOUNCE = 0.22;
const SHOOT_COOLDOWN = 0.25;

export function setFacingRight(right) { facingRight = right; }

// ─── Canvas texture: Fireball ───
function createFireballTexture() {
  const s = 64, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  // Outer flame glow
  const outerGlow = x.createRadialGradient(32, 32, 2, 32, 32, 30);
  outerGlow.addColorStop(0, 'rgba(255,255,200,0.9)');
  outerGlow.addColorStop(0.3, 'rgba(255,165,0,0.7)');
  outerGlow.addColorStop(0.6, 'rgba(255,69,0,0.5)');
  outerGlow.addColorStop(1, 'rgba(255,0,0,0)');
  x.fillStyle = outerGlow;
  x.fillRect(0, 0, s, s);

  // Core fireball sphere
  const core = x.createRadialGradient(30, 28, 2, 32, 32, 18);
  core.addColorStop(0, '#fffde7');
  core.addColorStop(0.3, '#ffeb3b');
  core.addColorStop(0.6, '#ff9800');
  core.addColorStop(0.85, '#ff5722');
  core.addColorStop(1, '#d32f2f');
  x.fillStyle = core;
  x.beginPath(); x.arc(32, 32, 16, 0, Math.PI * 2); x.fill();

  // Inner bright spot
  const inner = x.createRadialGradient(28, 28, 1, 30, 30, 8);
  inner.addColorStop(0, 'rgba(255,255,255,0.9)');
  inner.addColorStop(1, 'rgba(255,255,200,0)');
  x.fillStyle = inner;
  x.beginPath(); x.arc(28, 28, 8, 0, Math.PI * 2); x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ─── Canvas texture: Fire trail particle ───
function createFireTrailTexture() {
  const s = 32, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  const grad = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,200,50,1)');
  grad.addColorStop(0.4, 'rgba(255,120,0,0.6)');
  grad.addColorStop(1, 'rgba(255,50,0,0)');
  x.fillStyle = grad;
  x.fillRect(0, 0, s, s);

  const tex = new THREE.CanvasTexture(c);
  return tex;
}

const fireballTex = createFireballTexture();
const fireTrailTex = createFireTrailTexture();

// ══════════════════════════════════════════════
//  Shoot a fireball
// ══════════════════════════════════════════════
export function shootFireball(scene, playerX, playerY) {
  if (shootCooldown > 0) return false;
  if (fireballs.length >= MAX_FIREBALLS) return false;

  shootCooldown = SHOOT_COOLDOWN;

  const dir = facingRight ? 1 : -1;
  const size = 0.6;
  const geo = new THREE.PlaneGeometry(size, size);
  const mat = new THREE.MeshBasicMaterial({
    map: fireballTex, transparent: true, alphaTest: 0.05,
    side: THREE.DoubleSide, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(playerX + dir * 0.5, playerY, 0.2);
  scene.add(mesh);

  fireballs.push({
    mesh,
    x: playerX + dir * 0.5,
    y: playerY,
    velX: dir * FIREBALL_SPEED,
    velY: 0,
    alive: true,
    life: 3.0,
    bounceCount: 0,
    spawnX: playerX,
    trailTimer: 0,
  });

  // Muzzle flash particle burst
  for (let i = 0; i < 5; i++) {
    spawnFireParticle(scene, playerX + dir * 0.6, playerY,
      dir * (0.03 + Math.random() * 0.05),
      (Math.random() - 0.5) * 0.06,
      0.2 + Math.random() * 0.15
    );
  }

  return true;
}

// ══════════════════════════════════════════════
//  Update fireballs each frame
// ══════════════════════════════════════════════
export function updateFireballs(elapsed, scene) {
  // Cooldown
  if (shootCooldown > 0) shootCooldown -= 0.016;

  fireballs.forEach(fb => {
    if (!fb.alive) return;

    fb.life -= 0.016;
    if (fb.life <= 0 || Math.abs(fb.x - fb.spawnX) > 30 || fb.bounceCount > 6) {
      fb.alive = false;
      destroyFireball(fb, scene);
      return;
    }

    // Apply gravity
    fb.velY += config.gravity * 0.8;
    if (fb.velY < -0.3) fb.velY = -0.3;

    fb.x += fb.velX;
    fb.y += fb.velY;

    // Platform collision — bounce!
    const fbHalf = 0.2;
    const fbBottom = fb.y - fbHalf;
    const fbTop = fb.y + fbHalf;
    const fbLeft = fb.x - fbHalf;
    const fbRight = fb.x + fbHalf;

    for (const p of platforms) {
      const pl = p.x - p.width / 2, pr = p.x + p.width / 2;
      const pb = p.y - p.height / 2, pt = p.y + p.height / 2;

      if (fbRight > pl && fbLeft < pr && fbTop > pb && fbBottom < pt) {
        // Hit platform — bounce up!
        if (fb.velY <= 0) {
          fb.y = pt + fbHalf;
          fb.velY = FIREBALL_BOUNCE;
          fb.bounceCount++;
          // Spawn bounce spark
          spawnFireParticle(scene, fb.x, fb.y - 0.2,
            (Math.random() - 0.5) * 0.04,
            0.04 + Math.random() * 0.03,
            0.15
          );
        } else {
          // Hit from below
          fb.velY = -0.05;
        }
        break;
      }
    }

    // Update mesh
    fb.mesh.position.set(fb.x, fb.y, 0.2);

    // Rotation animation
    fb.mesh.rotation.z += fb.velX * 8;

    // Scale pulse
    const pulse = 0.9 + Math.sin(elapsed * 15 + fb.x * 5) * 0.15;
    fb.mesh.scale.set(pulse, pulse, 1);

    // Trail particles
    fb.trailTimer += 0.016;
    if (fb.trailTimer > 0.04) {
      fb.trailTimer = 0;
      spawnFireParticle(scene, fb.x, fb.y,
        -fb.velX * 0.2 + (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.03 + 0.02,
        0.2 + Math.random() * 0.1
      );
    }
  });

  // Clean up dead fireballs
  for (let i = fireballs.length - 1; i >= 0; i--) {
    if (!fireballs[i].alive) fireballs.splice(i, 1);
  }

  // Update fire particles
  updateFireParticles(scene);
}

// ══════════════════════════════════════════════
//  Check fireballs ↔ enemies
// ══════════════════════════════════════════════
export function checkFireballEnemyCollisions(enemies, scene) {
  const kills = [];

  for (const fb of fireballs) {
    if (!fb.alive) continue;

    const fbH = 0.25;
    const fbL = fb.x - fbH, fbR = fb.x + fbH;
    const fbB = fb.y - fbH, fbT = fb.y + fbH;

    for (const e of enemies) {
      if (!e.alive) continue;
      if (e.type === 'spike') continue; // Spikes are immune to fireballs

      const ex = e.x || e.mesh.position.x;
      const ey = e.y || e.mesh.position.y;
      const eL = ex - e.width / 2;
      const eR = ex + e.width / 2;
      const eB = ey - e.height / 2;
      const eT = ey + e.height / 2;

      if (fbR > eL && fbL < eR && fbT > eB && fbB < eT) {
        // Fireball hit enemy!
        fb.alive = false;
        destroyFireball(fb, scene, true);
        kills.push(e);
        break;
      }
    }
  }

  return kills;
}

function destroyFireball(fb, scene, explosion) {
  scene.remove(fb.mesh);
  fb.mesh.geometry.dispose();
  fb.mesh.material.dispose();

  if (explosion) {
    // Big explosion particles
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;
      spawnFireParticle(scene, fb.x, fb.y,
        Math.cos(angle) * (0.06 + Math.random() * 0.08),
        Math.sin(angle) * (0.06 + Math.random() * 0.08),
        0.3 + Math.random() * 0.2,
        true
      );
    }
  }
}

// ══════════════════════════════════════════════
//  Fire trail particles
// ══════════════════════════════════════════════
function spawnFireParticle(scene, x, y, vx, vy, life, big) {
  const size = big ? (0.2 + Math.random() * 0.25) : (0.1 + Math.random() * 0.15);
  const geo = new THREE.PlaneGeometry(size, size);

  // Random fire color
  const colors = ['#fff9c4', '#ffeb3b', '#ff9800', '#ff5722', '#f44336'];
  const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)]);

  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity: 1.0,
    depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, 0.22);
  scene.add(mesh);

  fireParticles.push({ mesh, life, maxLife: life, vx, vy });
}

function updateFireParticles(scene) {
  for (let i = fireParticles.length - 1; i >= 0; i--) {
    const p = fireParticles[i];
    p.life -= 0.016;
    p.mesh.position.x += p.vx;
    p.mesh.position.y += p.vy;
    p.vy -= 0.001;
    const t = Math.max(0, p.life / p.maxLife);
    p.mesh.material.opacity = t;
    p.mesh.scale.set(t, t, 1);

    if (p.life <= 0) {
      scene.remove(p.mesh);
      p.mesh.geometry.dispose();
      p.mesh.material.dispose();
      fireParticles.splice(i, 1);
    }
  }
}

// Get active fireball count for UI
export function getFireballCount() { return fireballs.length; }
