import * as THREE from 'three';
import { config } from './config.js';

// ============================================================
//  Canvas-API coin texture generator  (no external image needed)
// ============================================================
function createCoinTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Transparent background
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.42;

  // Outer gold ring
  const ringGrad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
  ringGrad.addColorStop(0, '#ffe566');
  ringGrad.addColorStop(0.45, '#ffcc00');
  ringGrad.addColorStop(0.75, '#cc9900');
  ringGrad.addColorStop(1, '#996600');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();

  // Inner face
  const innerR = r * 0.78;
  const innerGrad = ctx.createRadialGradient(cx - innerR * 0.2, cy - innerR * 0.2, innerR * 0.05, cx, cy, innerR);
  innerGrad.addColorStop(0, '#fff7cc');
  innerGrad.addColorStop(0.3, '#ffe066');
  innerGrad.addColorStop(0.7, '#ffcc00');
  innerGrad.addColorStop(1, '#e6a800');
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = innerGrad;
  ctx.fill();

  // Star emboss in center
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  const spikes = 5;
  const outerStar = innerR * 0.5;
  const innerStar = innerR * 0.22;
  for (let i = 0; i < spikes * 2; i++) {
    const rad = (i * Math.PI) / spikes - Math.PI / 2;
    const dist = i % 2 === 0 ? outerStar : innerStar;
    if (i === 0) ctx.moveTo(Math.cos(rad) * dist, Math.sin(rad) * dist);
    else ctx.lineTo(Math.cos(rad) * dist, Math.sin(rad) * dist);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,200,0.55)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(204,153,0,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Highlight shine
  const shineGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx - r * 0.3, cy - r * 0.3, r * 0.6);
  shineGrad.addColorStop(0, 'rgba(255,255,255,0.6)');
  shineGrad.addColorStop(0.5, 'rgba(255,255,255,0.15)');
  shineGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = shineGrad;
  ctx.fill();

  // Border ring
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(153,102,0,0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// ============================================================
//  Sparkle particle texture  (canvas API)
// ============================================================
function createSparkleTexture() {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
  grad.addColorStop(0, 'rgba(255,255,200,1)');
  grad.addColorStop(0.3, 'rgba(255,215,0,0.8)');
  grad.addColorStop(1, 'rgba(255,215,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// ============================================================
//  Coin system
// ============================================================
const coins = [];         // { mesh, baseY, collected, sparkles }
const coinTexture = createCoinTexture();
const sparkleTexture = createSparkleTexture();

let coinScore = 0;
let coinCount = 0;

const COIN_RADIUS = 0.45;

export function getCoinScore() { return coinScore; }
export function getCoinCount() { return coinCount; }

/**
 * Place a single coin into the scene at world-space (x, y).
 */
export function placeCoin(scene, worldX, worldY) {
  const geo = new THREE.PlaneGeometry(COIN_RADIUS * 2, COIN_RADIUS * 2);
  const mat = new THREE.MeshStandardMaterial({
    map: coinTexture,
    transparent: true,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
    emissive: 0x997700,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.6,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(worldX, worldY, 0.15);
  mesh.castShadow = false;
  scene.add(mesh);

  coins.push({ mesh, baseY: worldY, collected: false, sparkles: null, sparkleTime: 0 });
}

/**
 * Animate all coins (rotation + bob) and handle sparkle particles.
 */
export function animateCoins(time) {
  coins.forEach((c) => {
    if (c.collected) {
      // Animate sparkle particles
      if (c.sparkles) {
        c.sparkleTime += 0.05;
        if (c.sparkleTime > 1.0) {
          // Remove sparkles
          c.sparkles.forEach(s => {
            s.parent.remove(s);
            s.geometry.dispose();
            s.material.dispose();
          });
          c.sparkles = null;
        } else {
          c.sparkles.forEach((s, i) => {
            const angle = (i / c.sparkles.length) * Math.PI * 2;
            const spread = c.sparkleTime * 2.0;
            s.position.x += Math.cos(angle) * 0.06;
            s.position.y += Math.sin(angle) * 0.06 + 0.02;
            s.material.opacity = 1.0 - c.sparkleTime;
            const sc = (1.0 - c.sparkleTime) * 0.5;
            s.scale.set(sc, sc, 1);
          });
        }
      }
      return;
    }

    // Bob motion
    c.mesh.position.y = c.baseY + Math.sin(time * 3.0 + c.mesh.position.x * 1.5) * 0.12;

    // Gentle "fake spin" via scale-x squash/stretch
    c.mesh.scale.x = 0.7 + 0.3 * Math.abs(Math.sin(time * 2.5 + c.mesh.position.x));

    // Emissive pulse
    c.mesh.material.emissiveIntensity = 0.25 + 0.2 * Math.sin(time * 4.0 + c.mesh.position.x * 2.0);
  });
}

/**
 * Check if the player collects any coins.
 */
export function checkCoinCollection(playerX, playerY, scene) {
  const pickupDist = config.playerSize * 0.55 + COIN_RADIUS;

  coins.forEach((c) => {
    if (c.collected) return;

    const dx = playerX - c.mesh.position.x;
    const dy = playerY - c.mesh.position.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < pickupDist) {
      c.collected = true;
      coinScore += 50;
      coinCount++;

      // Spawn sparkle particles
      const sparkles = [];
      const numParticles = 8;
      for (let i = 0; i < numParticles; i++) {
        const sg = new THREE.PlaneGeometry(0.3, 0.3);
        const sm = new THREE.MeshBasicMaterial({
          map: sparkleTexture,
          transparent: true,
          opacity: 1.0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const spark = new THREE.Mesh(sg, sm);
        spark.position.copy(c.mesh.position);
        spark.position.z = 0.2;
        scene.add(spark);
        sparkles.push(spark);
      }
      c.sparkles = sparkles;
      c.sparkleTime = 0;

      // Hide the coin mesh
      scene.remove(c.mesh);
    }
  });
}
