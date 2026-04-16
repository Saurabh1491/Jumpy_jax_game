import * as THREE from 'three';
import { buildLevel, animateMysteryBlocks, getScore } from './src/level.js';
import { setupPlayer, updatePlayer, isSliding, getFacingRight, getSlideCombo, slideScreenShake, gamepadConnected } from './src/player.js';
import { animateCoins, checkCoinCollection, getCoinScore, getCoinCount } from './src/coin.js';
import { updateEnemies, checkEnemyCollisions, getLives, getInvincibleTimer, enemies, addLife, killEnemyByFireball, setStarInvincible } from './src/enemy.js';
import { updatePowerups, checkPowerupCollection, hasFirePower, getStarTimer, getMegaTimer, updateAllPowerupEffects } from './src/powerup.js';
import { updateFireballs, checkFireballEnemyCollisions } from './src/fireball.js';
import { initEnvironment, updateEnvironment, spawnDustPuff, spawnImpactShockwave } from './src/effects.js';
import { playerState } from './src/player.js';
import { config } from './src/config.js';

// --- Scene Setup ---
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x87ceeb, 0.003);

const aspect = window.innerWidth / window.innerHeight;
const frustumSize = 17;
const camera = new THREE.OrthographicCamera(
  (frustumSize * aspect) / -2, (frustumSize * aspect) / 2,
  frustumSize / 2, frustumSize / -2, 0.1, 100
);
camera.position.set(0, 5, 20);

// ── PERF: Disabled antialias, capped pixelRatio to 1, prefer high-performance GPU ──
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1); // PERF: Always 1× — smart TVs are 1080p, 2× wastes fill rate
// PERF: Shadows disabled entirely — biggest single-impact optimization for low-end GPUs
renderer.shadowMap.enabled = false;
// PERF: NoToneMapping eliminates per-fragment tone mapping math
renderer.toneMapping = THREE.NoToneMapping;
document.body.appendChild(renderer.domElement);

// --- Lighting ---
// Ambient provides base brightness so no face is pure black.
// Reduced to 0.7 so the directional light's contribution is visible.
scene.add(new THREE.AmbientLight(0xffffff, 0.7));

// Low-intensity directional light — adds subtle depth shading to level blocks
// (only affects MeshLambertMaterial objects; MeshBasicMaterial sprites ignore it)
// No shadows enabled → zero shadow-map GPU cost.
const dirLight = new THREE.DirectionalLight(0xfff4e0, 0.4); // warm white, low intensity
dirLight.position.set(5, 10, 8); // upper-right — top faces brighter, side faces darker
dirLight.castShadow = false;
scene.add(dirLight);

// --- Game Init ---
buildLevel(scene);
const player = setupPlayer(scene);
initEnvironment(scene);

const scoreEl = document.getElementById('score');
const coinEl = document.getElementById('coin-count');
const livesEl = document.getElementById('lives');
const powerEl = document.getElementById('power-status');
const slideEl = document.getElementById('slide-status');
const comboEl = document.getElementById('combo-display');

// Castle flag zone
const VICTORY_X = 220 * config.blockSize;

// Screen shake state
let shakeIntensity = 0;
let shakeDecay = 0.9;

function triggerShake(intensity) {
  shakeIntensity = Math.max(shakeIntensity, intensity);
}

// Combo popup state
let comboPopups = [];

function spawnComboPopup(x, y, count) {
  const existingPopup = document.querySelector('.combo-popup-active');
  if (existingPopup) existingPopup.remove();

  const popup = document.createElement('div');
  popup.className = 'combo-popup-active';
  popup.textContent = count >= 3 ? `⚡ ${count}X SLIDE COMBO! ⚡` : `💨 SLIDE KILL x${count}!`;
  popup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.5);
    font-family: 'Press Start 2P', monospace;
    font-size: ${count >= 3 ? '1.2rem' : '0.9rem'};
    color: ${count >= 3 ? '#ffcc00' : '#ffa500'};
    text-shadow: 0 0 20px rgba(255,180,0,0.8), 2px 2px 0 #000;
    pointer-events: none;
    z-index: 50;
    animation: comboPopAnim 1.2s ease-out forwards;
    white-space: nowrap;
  `;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1200);
}

// --- Game Loop ---
const clock = new THREE.Clock();
let gameOver = false;
let victory = false;
let slideKillScore = 0; // Bonus score from slide kills

// PERF: Frame counter for throttling UI updates and non-critical work
let frameCount = 0;
// PERF: Cache last background position to avoid redundant CSS writes
let lastBgPosX = 0;
// PERF: Track last camera zoom to skip unnecessary projection matrix updates
let lastCameraZoom = 1;

function animate() {
  requestAnimationFrame(animate);

  if (gameOver || victory) {
    // Gamepad: Start button (9) or A button (0) restarts the game
    if (gamepadConnected) {
      const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (let i = 0; i < gamepads.length; i++) {
        const gp = gamepads[i];
        if (gp && gp.connected && (gp.buttons[9]?.pressed || gp.buttons[0]?.pressed)) {
          location.reload();
          return;
        }
      }
    }
    renderer.render(scene, camera);
    return;
  }

  frameCount++;
  // ══ DELTA-TIME: Frame-rate independent game loop ══
  // getDelta() MUST be called before getElapsedTime() — Three.js Clock internals
  // dt = actual seconds since last frame. Clamped to prevent death spiral.
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.05); // Cap at ~20fps equivalent
  const elapsed = clock.getElapsedTime();

  updatePlayer(dt);
  animateMysteryBlocks(elapsed, dt);
  animateCoins(elapsed, dt);
  updateEnemies(elapsed, scene, player.position.x, dt);
  updatePowerups(elapsed, scene, dt);
  updateFireballs(elapsed, scene, dt);
  updateAllPowerupEffects(scene, dt);
  updateEnvironment(elapsed, camera.position.x, dt);

  // Coin collection
  checkCoinCollection(player.position.x, player.position.y, scene);

  // Power-up collection
  const pu = checkPowerupCollection(player.position.x, player.position.y, scene);
  if (pu.addLife) addLife();
  if (pu.starPower) setStarInvincible(10);

  // Fireball ↔ Enemy collisions
  const fireKills = checkFireballEnemyCollisions(enemies, scene);
  fireKills.forEach(e => {
    killEnemyByFireball(e, scene);
    triggerShake(0.08);
  });

  // Star power — touching enemies kills them!
  const starActive = getStarTimer() > 0;
  const sliding = isSliding();

  // Enemy collision
  if (starActive) {
    // During star power, enemies die on contact
    const pH = config.playerSize / 2;
    const pL = player.position.x - pH, pR = player.position.x + pH;
    const pB = player.position.y - pH, pT = player.position.y + pH;
    for (const e of enemies) {
      if (!e.alive) continue;
      const ex = e.type === 'spike' ? e.mesh.position.x : e.x;
      const ey = e.type === 'spike' ? e.mesh.position.y : e.y;
      const eL = ex - e.width / 2, eR = ex + e.width / 2;
      const eB = ey - e.height / 2, eT = ey + e.height / 2;
      if (pR > eL && pL < eR && pT > eB && pB < eT) {
        if (e.type !== 'spike') {
          killEnemyByFireball(e, scene);
          triggerShake(0.1);
        }
      }
    }
  } else if (sliding) {
    // ── SLIDE KILL — Mario slides through enemies! ──
    const pH = config.playerSize / 2;
    const slideW = config.playerSize * 0.75; // wider hitbox during slide
    const slideH = config.playerSize * 0.35; // lower profile — can pass through gaps!
    const pL = player.position.x - slideW;
    const pR = player.position.x + slideW;
    const pB = player.position.y - pH;
    const pT = player.position.y - pH + slideH; // only bottom portion

    let slideKilledThisFrame = false;

    for (const e of enemies) {
      if (!e.alive) continue;
      if (e.type === 'spike') continue; // Can't slide through spikes
      if (e.type === 'bulletbill') continue; // Can't slide through bullets

      const ex = e.x;
      const ey = e.y;
      const eL = ex - e.width / 2, eR = ex + e.width / 2;
      const eB = ey - e.height / 2, eT = ey + e.height / 2;

      if (pR > eL && pL < eR && pT > eB && pB < eT) {
        killEnemyByFireball(e, scene);

        // Slide kill bonus score (combo multiplier!)
        const combo = getSlideCombo();
        const bonusScore = 50 * combo;
        slideKillScore += bonusScore;

        // Impact effects!
        triggerShake(0.15);
        spawnImpactShockwave(scene, ex, ey);
        spawnDustPuff(scene, ex, ey, 6, getFacingRight() ? 1 : -1);

        slideKilledThisFrame = true;

        // Combo popup
        spawnComboPopup(ex, ey, combo);
      }
    }

    // Also check for side collisions with enemies that can hurt
    if (!slideKilledThisFrame) {
      const er = checkEnemyCollisions(player.position.x, player.position.y, playerState.velY, scene);
      if (er.bounce) playerState.velY = 0.35;
      if (er.hit) {
        playerState.velY = 0.3;
        playerState.velX = playerState.velX > 0 ? -0.15 : 0.15;
        triggerShake(0.15);
        if (er.lives <= 0) { gameOver = true; showOverlay('game-over'); }
      }
    }
  } else {
    // Normal collision
    const er = checkEnemyCollisions(player.position.x, player.position.y, playerState.velY, scene);
    if (er.bounce) {
      playerState.velY = 0.35;
      triggerShake(0.06);
    }
    if (er.hit) {
      playerState.velY = 0.3;
      playerState.velX = playerState.velX > 0 ? -0.15 : 0.15;
      triggerShake(0.18);
      if (er.lives <= 0) { gameOver = true; showOverlay('game-over'); }
    }
  }

  // Invincibility blink (but not during star power)
  const inv = getInvincibleTimer();
  if (starActive) {
    player.visible = true;
  } else {
    player.visible = inv > 0 ? Math.floor(inv * 12) % 2 === 0 : true;
  }

  // Victory check
  if (player.position.x >= VICTORY_X) {
    victory = true;
    showVictory();
  }

  // ── Camera with screen shake (including slide shake) ──
  // DELTA-TIME: Camera lerp and shake decay are frame-rate independent
  const timeScale = dt * 60; // 1.0 at 60fps, 2.0 at 30fps, etc.
  const totalShake = Math.max(shakeIntensity, slideScreenShake);
  const targetCamX = player.position.x;
  const targetCamY = player.position.y + 2;
  camera.position.x += (targetCamX - camera.position.x) * 0.08 * timeScale;
  camera.position.y += (targetCamY - camera.position.y) * 0.04 * timeScale;

  // Apply shake
  if (totalShake > 0.001) {
    camera.position.x += (Math.random() - 0.5) * totalShake * 2;
    camera.position.y += (Math.random() - 0.5) * totalShake * 2;
    shakeIntensity *= Math.pow(shakeDecay, timeScale);
  } else {
    shakeIntensity = 0;
  }

  // Slight zoom during slide for dynamic feel
  let targetZoom;
  if (sliding) {
    targetZoom = 1 - 0.015;
  } else {
    targetZoom = 1;
  }
  camera.zoom += (targetZoom - camera.zoom) * (sliding ? 0.1 : 0.05) * timeScale;

  // PERF: Only update projection matrix when zoom actually changed
  if (Math.abs(camera.zoom - lastCameraZoom) > 0.0001) {
    camera.updateProjectionMatrix();
    lastCameraZoom = camera.zoom;
  }

  // PERF: Directional light removed — no per-frame position updates needed

  // PERF: Only update background CSS when position changes by ≥1px
  const bgPosX = Math.round(-camera.position.x * 20);
  if (bgPosX !== lastBgPosX) {
    document.body.style.backgroundPosition = `${bgPosX}px center`;
    lastBgPosX = bgPosX;
  }

  // PERF: Throttle UI updates to every 4th frame — text reflow is expensive
  if (frameCount % 4 === 0) {
    if (scoreEl) {
      let s = getScore() + getCoinScore() + Math.floor(player.position.x) + slideKillScore;
      scoreEl.innerText = `Score: ${Math.max(0, s)}`;
    }
    if (coinEl) coinEl.innerText = `🪙 × ${getCoinCount()}`;
    if (livesEl) livesEl.innerText = '❤️'.repeat(Math.max(0, getLives()));

    // Power status UI
    if (powerEl) {
      let status = '';
      if (getStarTimer() > 0) {
        status = `⭐ ${Math.ceil(getStarTimer())}s`;
      } else if (hasFirePower()) {
        status = '🔥 FIRE';
      }
      if (getMegaTimer() > 0) {
        status += (status ? ' | ' : '') + `🍄 ${Math.ceil(getMegaTimer())}s`;
      }
      powerEl.innerText = status;
      powerEl.style.display = status ? 'block' : 'none';
    }
  }

  // Slide status indicator — PERF: moved into throttled block
  if (frameCount % 4 === 0) {
    if (slideEl) {
      if (sliding) {
        slideEl.innerText = '⚡ SLIDING';
        slideEl.style.display = 'block';
        slideEl.style.opacity = '1';
      } else {
        const op = parseFloat(slideEl.style.opacity || '0');
        if (op > 0) {
          slideEl.style.opacity = String(Math.max(0, op - 0.15));
        } else {
          slideEl.style.display = 'none';
        }
      }
    }
  }

  renderer.render(scene, camera);
}

function showOverlay(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'flex';
}

function showVictory() {
  let finalScore = getScore() + getCoinScore() + Math.floor(player.position.x) + slideKillScore;
  finalScore += getLives() * 200;
  if (finalScore < 0) finalScore = 0;
  const display = document.getElementById('final-score-display');
  if (display) display.innerText = `Final Score: ${finalScore}`;
  showOverlay('victory');
}

// Restart handlers
document.getElementById('restart-btn')?.addEventListener('click', () => location.reload());
document.getElementById('replay-btn')?.addEventListener('click', () => location.reload());

window.addEventListener('resize', () => {
  const a = window.innerWidth / window.innerHeight;
  camera.left = (frustumSize * a) / -2;
  camera.right = (frustumSize * a) / 2;
  camera.top = frustumSize / 2;
  camera.bottom = frustumSize / -2;
  camera.updateProjectionMatrix();
  lastCameraZoom = camera.zoom;
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
