import * as THREE from 'three';
import { config } from './config.js';
import { checkCollisions, handleMysteryBlockHit } from './level.js';
import { shootFireball, setFacingRight } from './fireball.js';
import { hasFirePower, getStarTimer, getMegaTimer } from './powerup.js';
import { spawnDustPuff, spawnSlideTrail, spawnSpeedLines, spawnGroundSparks } from './effects.js';

export const playerState = {
  velY: 0,
  velX: 0,
  isGrounded: false,
  isSliding: false,
};

export const keys = {
  left: false,
  right: false,
  up: false,
  fire: false,
  down: false,
};

let playerMesh;
let marioLeftTex;
let marioRightTex;
let currentScene;
let facingRight = true;

// ══════════════════════════════════════════════
//  Slide / Dash Mechanic — Professional Grade
// ══════════════════════════════════════════════
let slideTimer = 0;
let slideCooldown = 0;
let slideTrailTimer = 0;
let slideDustTimer = 0;
let slideSparkTimer = 0;
let slideSpeedLineTimer = 0;
let slideComboCount = 0;
let slideComboTimer = 0;
const SLIDE_DURATION = 0.50;     // How long the slide lasts
const SLIDE_COOLDOWN = 0.30;     // Cooldown between slides
const SLIDE_SPEED = 0.45;        // Burst speed during slide
const SLIDE_SQUASH_Y = 0.45;     // Mario squishes down (lower = more squash)
const SLIDE_STRETCH_X = 1.45;    // Mario stretches forward
const SLIDE_HITBOX_HEIGHT = 0.35; // Reduced hitbox during slide (can pass through gaps)

// Star power visual effect
let starGlowMesh = null;

// Running dust timer
let runDustTimer = 0;

// PERF: Pre-created Color objects to avoid per-frame allocations
const COLOR_EMISSIVE_BLACK = new THREE.Color(0x000000);
const COLOR_EMISSIVE_FIRE = new THREE.Color(0xff5500);
const COLOR_EMISSIVE_PURPLE = new THREE.Color(0x7b1fa2);
const COLOR_EMISSIVE_SLIDE_ORANGE = new THREE.Color(0xffa000);
const COLOR_EMISSIVE_SLIDE_RED = new THREE.Color(0xff4400);
const _hslColor = new THREE.Color(); // reusable for star power

// Landing effect state
let wasInAir = false;

// Slide ready indicator
let slideReadyMesh = null;

// Screen shake export for main.js
export let slideScreenShake = 0;

export function getPlayerMesh() { return playerMesh; }
export function isSliding() { return playerState.isSliding; }
export function getFacingRight() { return facingRight; }
export function getSlideCombo() { return slideComboCount; }

// ══════════════════════════════════════════════
//  GAMEPAD CONTROLLER SUPPORT
// ══════════════════════════════════════════════
const gpState = { left: false, right: false, up: false, down: false, fire: false };
let prevGpButtons = [];
const GP_DEADZONE = 0.3;
export let gamepadConnected = false;

function pollGamepad() {
  const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
  let gp = null;
  for (let i = 0; i < gamepads.length; i++) {
    if (gamepads[i] && gamepads[i].connected) { gp = gamepads[i]; break; }
  }

  // Reset gamepad state each frame
  gpState.left = false;
  gpState.right = false;
  gpState.up = false;
  gpState.down = false;
  gpState.fire = false;

  if (!gp) {
    gamepadConnected = false;
    prevGpButtons = [];
    return;
  }
  gamepadConnected = true;

  const curr = Array.from(gp.buttons, b => b.pressed);
  const prev = prevGpButtons;
  const axes = gp.axes;
  const stickX = axes[0] || 0;
  const stickY = axes[1] || 0;

  // ── Movement: Left stick + D-pad ──
  // D-pad: 14=Left, 15=Right, 12=Up, 13=Down
  gpState.left  = stickX < -GP_DEADZONE || curr[14];
  gpState.right = stickX >  GP_DEADZONE || curr[15];
  gpState.down  = stickY >  GP_DEADZONE || curr[13];

  // ── Jump: A(0) or D-pad Up(12) ──
  const jumpBtn  = curr[0] || curr[12];
  const jumpPrev = (prev.length > 0) && (prev[0] || prev[12]);
  gpState.up = jumpBtn;

  if (jumpBtn && !jumpPrev) {
    // Edge: just pressed → trigger jump
    if (playerState.isGrounded && !playerState.isSliding && playerMesh) {
      playerState.velY = config.jumpForce;
      playerState.isGrounded = false;
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 3, facingRight ? 1 : -1);
    }
  }
  if (!jumpBtn && jumpPrev) {
    // Edge: just released → variable jump height cut
    if (playerState.velY > 0) {
      playerState.velY *= config.jumpCutMultiplier;
    }
  }

  // ── Fire: B(1), Y(3), or RB(5) ──
  const fireBtn  = curr[1] || curr[3] || curr[5];
  const firePrev = (prev.length > 0) && (prev[1] || prev[3] || prev[5]);
  gpState.fire = fireBtn;

  if (fireBtn && !firePrev) {
    if (hasFirePower() && playerMesh) {
      shootFireball(currentScene, playerMesh.position.x, playerMesh.position.y);
    }
  }

  // ── Slide/Dash: X(2), LB(4), or D-pad Down(13) ──
  const slideBtn  = curr[2] || curr[4] || curr[13];
  const slidePrev = (prev.length > 0) && (prev[2] || prev[4] || prev[13]);

  if (slideBtn && !slidePrev) {
    if (playerState.isGrounded && slideCooldown <= 0 && !playerState.isSliding) {
      startSlide();
    }
  }

  // Save current state for next frame edge detection
  prevGpButtons = curr;
}

// ══════════════════════════════════════════════════════════
//  PNG Sprite Loader — checkered BG strip + auto-crop
// ══════════════════════════════════════════════════════════
const CHAR_WIDTH    = config.playerSize * 1.15;
const CHAR_HEIGHT   = config.playerSize * 1.5;
const CHAR_OFFSET_Y = (CHAR_HEIGHT - config.playerSize) / 2;

/**
 * Loads a PNG character sprite, strips the baked-in checkered
 * "transparency" pattern, erodes JPEG-like noise, isolates
 * the main character via flood-fill, auto-crops, and returns
 * a clean THREE.CanvasTexture with real alpha transparency.
 */
function loadPngSprite(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const W = img.width, H = img.height;
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const id = ctx.getImageData(0, 0, W, H);
      const px = id.data;

      // ── Pass 1: Kill checkered pseudo-transparency background ──
      // The PNG has a baked-in gray checkered pattern that looks like
      // a transparency grid but is actually opaque gray pixels.
      // Checkered pixels are neutral-gray (very low RGB variance)
      // at mid-brightness. Character colors have high saturation/contrast.
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i], g = px[i + 1], b = px[i + 2], a = px[i + 3];
        if (a < 10) continue; // already transparent
        const range = Math.max(r, g, b) - Math.min(r, g, b);
        const avg = (r + g + b) / 3;
        // Gray pixels with low color variance at mid-brightness → background
        if (range < 35 && avg > 70 && avg < 230) {
          px[i + 3] = 0;
        }
      }

      // ── Pass 2: Erode isolated artifact pixels (stray noise) ──
      const snap = new Uint8Array(W * H);
      for (let i = 0; i < snap.length; i++) snap[i] = px[i * 4 + 3];
      for (let y = 1; y < H - 1; y++)
        for (let x = 1; x < W - 1; x++) {
          const idx = y * W + x;
          if (!snap[idx]) continue;
          let transparentNeighbors = 0;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++)
              if ((dx || dy) && !snap[(y + dy) * W + (x + dx)]) transparentNeighbors++;
          if (transparentNeighbors >= 6) px[idx * 4 + 3] = 0;
        }

      // ── Pass 3: Keep only the main character (flood fill from center) ──
      // Strips any watermark / sparkle artifacts in image corners.
      const midX = W >> 1, midY = H >> 1;
      let seed = -1;
      for (let r = 0; r < Math.max(W, H) && seed < 0; r++)
        for (let dy = -r; dy <= r && seed < 0; dy++)
          for (let dx = -r; dx <= r && seed < 0; dx++) {
            if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
            const sx = midX + dx, sy = midY + dy;
            if (sx >= 0 && sx < W && sy >= 0 && sy < H &&
                px[(sy * W + sx) * 4 + 3] > 10) seed = sy * W + sx;
          }

      if (seed >= 0) {
        const keep = new Uint8Array(W * H);
        const q = [seed]; keep[seed] = 1;
        let head = 0;
        while (head < q.length) {
          const p = q[head++];
          const py = (p / W) | 0, fx = p % W;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dy) continue;
              const nx = fx + dx, ny = py + dy;
              if (nx >= 0 && nx < W && ny >= 0 && ny < H) {
                const ni = ny * W + nx;
                if (!keep[ni] && px[ni * 4 + 3] > 10) {
                  keep[ni] = 1; q.push(ni);
                }
              }
            }
        }
        for (let i = 0; i < W * H; i++)
          if (px[i * 4 + 3] > 0 && !keep[i]) px[i * 4 + 3] = 0;
      }

      ctx.putImageData(id, 0, 0);

      // ── Auto-crop to tight character bounding box ──
      const fd = ctx.getImageData(0, 0, W, H).data;
      let x0 = W, x1 = 0, y0 = H, y1 = 0;
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++)
          if (fd[(y * W + x) * 4 + 3] > 10) {
            if (x < x0) x0 = x; if (x > x1) x1 = x;
            if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
      const pad = 2;
      x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
      x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
      const cw = x1 - x0 + 1, ch = y1 - y0 + 1;

      const out = document.createElement('canvas');
      out.width = cw; out.height = ch;
      out.getContext('2d').drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);

      const tex = new THREE.CanvasTexture(out);
      tex.magFilter = THREE.LinearFilter;
      tex.minFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      resolve(tex);
    };
    img.src = url;
  });
}

export function setupPlayer(scene) {
  currentScene = scene;
  // Load PNG Mario sprites — processed to strip checkered BG
  loadPngSprite('assets/images/characters/mario_right.png').then(tex => {
    marioRightTex = tex;
    if (playerMesh) {
      playerMesh.material.map = tex;
      playerMesh.material.needsUpdate = true;
      playerMesh.visible = true;
    }
  });
  loadPngSprite('assets/images/characters/mario_left.png').then(tex => {
    marioLeftTex = tex;
  });

  // Character-proportioned geometry with feet aligned to collision bottom
  const playerGeo = new THREE.PlaneGeometry(CHAR_WIDTH, CHAR_HEIGHT);
  playerGeo.translate(0, CHAR_OFFSET_Y, 0);
  // PERF: MeshBasicMaterial eliminates PBR shader cost
  const playerMat = new THREE.MeshBasicMaterial({ 
    transparent: true,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  playerMesh = new THREE.Mesh(playerGeo, playerMat);
  playerMesh.position.set(4, 4, 0.1);
  playerMesh.visible = false; // Hidden until first texture loads
  playerMesh.castShadow = false; // PERF: shadows disabled globally
  scene.add(playerMesh);

  // Star power glow ring
  const glowGeo = new THREE.PlaneGeometry(config.playerSize * 2.0, config.playerSize * 2.0);
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 64; glowCanvas.height = 64;
  const gctx = glowCanvas.getContext('2d');
  const gg = gctx.createRadialGradient(32, 32, 5, 32, 32, 32);
  gg.addColorStop(0, 'rgba(255,255,100,0.5)');
  gg.addColorStop(0.5, 'rgba(255,200,0,0.2)');
  gg.addColorStop(1, 'rgba(255,150,0,0)');
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 64, 64);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  const glowMat = new THREE.MeshBasicMaterial({
    map: glowTex, transparent: true, opacity: 0,
    depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  starGlowMesh = new THREE.Mesh(glowGeo, glowMat);
  starGlowMesh.position.set(4, 4, 0.05);
  scene.add(starGlowMesh);

  // Slide ready indicator — subtle arrow below Mario
  const readyCanvas = document.createElement('canvas');
  readyCanvas.width = 32; readyCanvas.height = 16;
  const rctx = readyCanvas.getContext('2d');
  const rg = rctx.createLinearGradient(0, 0, 32, 0);
  rg.addColorStop(0, 'rgba(255,200,50,0)');
  rg.addColorStop(0.5, 'rgba(255,200,50,0.6)');
  rg.addColorStop(1, 'rgba(255,200,50,0)');
  rctx.fillStyle = rg;
  rctx.beginPath();
  rctx.moveTo(6, 0);
  rctx.lineTo(26, 0);
  rctx.lineTo(16, 14);
  rctx.closePath();
  rctx.fill();
  const readyTex = new THREE.CanvasTexture(readyCanvas);
  const readyMat = new THREE.MeshBasicMaterial({
    map: readyTex, transparent: true, opacity: 0,
    side: THREE.DoubleSide, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  slideReadyMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.2),
    readyMat
  );
  slideReadyMesh.position.set(4, 3, 0.12);
  scene.add(slideReadyMesh);

  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    if ((e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') && playerState.isGrounded && !playerState.isSliding) {
      keys.up = true;
      playerState.velY = config.jumpForce;
      playerState.isGrounded = false;
      // Jump dust puff
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 3, facingRight ? 1 : -1);
    }
    // Fireball shooting — X, F, or Shift key
    if ((e.code === 'KeyX' || e.code === 'KeyF' || e.code === 'ShiftRight' || e.code === 'ShiftLeft') && !keys.fire) {
      keys.fire = true;
      if (hasFirePower()) {
        shootFireball(currentScene, playerMesh.position.x, playerMesh.position.y);
      }
    }
    // Slide / Dash — Down Arrow or S key (only while grounded)
    if ((e.code === 'ArrowDown' || e.code === 'KeyS') && !keys.down) {
      keys.down = true;
      if (playerState.isGrounded && slideCooldown <= 0 && !playerState.isSliding) {
        startSlide();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      keys.up = false;
      // Variable jump height — releasing early cuts upward velocity
      if (playerState.velY > 0) {
        playerState.velY *= config.jumpCutMultiplier;
      }
    }
    if (e.code === 'KeyX' || e.code === 'KeyF' || e.code === 'ShiftRight' || e.code === 'ShiftLeft') {
      keys.fire = false;
    }
    if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      keys.down = false;
    }
  });

  return playerMesh;
}

// ══════════════════════════════════════════════
//  INITIATE SLIDE — With full juice
// ══════════════════════════════════════════════
function startSlide() {
  playerState.isSliding = true;
  slideTimer = SLIDE_DURATION;
  slideCooldown = SLIDE_COOLDOWN;
  slideSparkTimer = 0;
  slideSpeedLineTimer = 0;

  // Burst of speed in facing direction
  const dir = facingRight ? 1 : -1;
  playerState.velX = dir * SLIDE_SPEED;

  // Initial dust burst at feet (big burst!)
  spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 8, dir);

  // Initial speed lines
  spawnSpeedLines(currentScene, playerMesh.position.x, playerMesh.position.y, dir, 4);

  // Ground sparks at start
  spawnGroundSparks(currentScene, playerMesh.position.x, playerMesh.position.y, dir, 5);

  // Combo tracking
  if (slideComboTimer > 0) {
    slideComboCount++;
  } else {
    slideComboCount = 1;
  }
  slideComboTimer = 1.5;

  // Small screen shake for impact
  slideScreenShake = 0.06;
}

export function updatePlayer(dt) {
  if (!playerMesh) return;

  // ── Poll gamepad controller each frame ──
  pollGamepad();

  // DELTA-TIME: timeScale = 1.0 at 60fps, 2.0 at 30fps, etc.
  const timeScale = dt * 60;
  // PERF: Cache Date.now() — avoids 6+ calls per frame
  const now = Date.now();

  // ── Track air state for landing effect ──
  const currentlyInAir = !playerState.isGrounded;

  // ── Slide cooldown ──
  if (slideCooldown > 0) slideCooldown -= dt;

  // ── Slide combo timer ──
  if (slideComboTimer > 0) {
    slideComboTimer -= dt;
    if (slideComboTimer <= 0) slideComboCount = 0;
  }

  // ── Screen shake decay ──
  if (slideScreenShake > 0.001) {
    slideScreenShake *= Math.pow(0.88, timeScale);
  } else {
    slideScreenShake = 0;
  }

  // ══════════════════════════════════════════
  //  SLIDE STATE
  // ══════════════════════════════════════════
  if (playerState.isSliding) {
    slideTimer -= dt;

    // End slide if timer runs out or player goes airborne
    if (slideTimer <= 0 || !playerState.isGrounded) {
      playerState.isSliding = false;
      slideTimer = 0;
      // Exit dust burst
      const dir = facingRight ? 1 : -1;
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 4, -dir);
    } else {
      // During slide: maintain high speed, low profile
      const dir = facingRight ? 1 : -1;
      const t = slideTimer / SLIDE_DURATION; // 1 → 0 as slide progresses

      // Speed deceleration curve (starts fast, ends slower)
      const speedCurve = 0.4 + t * 0.6;
      playerState.velX = dir * SLIDE_SPEED * speedCurve;

      // Squash & stretch visual — smooth easing
      const easeT = 1 - Math.pow(1 - t, 2); // ease-out
      const squashY = SLIDE_SQUASH_Y + (1 - SLIDE_SQUASH_Y) * (1 - easeT) * 0.3;
      const stretchX = SLIDE_STRETCH_X - (SLIDE_STRETCH_X - 1) * (1 - easeT) * 0.5;
      playerMesh.scale.set(
        stretchX,
        squashY,
        1
      );

      // Dynamic rotation tilt — lean into the slide
      const tiltAmount = 0.2 * t;
      playerMesh.rotation.z = dir * -tiltAmount;

      // Slide trail afterimages — DELTA-TIME: timers use real dt
      slideTrailTimer += dt;
      if (slideTrailTimer > 0.05) {
        slideTrailTimer = 0;
        spawnSlideTrail(currentScene, playerMesh.position.x, playerMesh.position.y, dir);
      }

      // Continuous dust during slide
      slideDustTimer += dt;
      if (slideDustTimer > 0.07) {
        slideDustTimer = 0;
        spawnDustPuff(currentScene, playerMesh.position.x - dir * 0.4, playerMesh.position.y, 2, dir);
      }

      // Speed lines during slide
      slideSpeedLineTimer += dt;
      if (slideSpeedLineTimer > 0.08) {
        slideSpeedLineTimer = 0;
        spawnSpeedLines(currentScene, playerMesh.position.x, playerMesh.position.y, dir, 2);
      }

      // Ground sparks (friction!)
      slideSparkTimer += dt;
      if (slideSparkTimer > 0.06) {
        slideSparkTimer = 0;
        spawnGroundSparks(currentScene, playerMesh.position.x, playerMesh.position.y, dir, 2);
      }
    }
  }

  // ══════════════════════════════════════════
  //  NORMAL MOVEMENT (when not sliding)
  // ══════════════════════════════════════════
  if (!playerState.isSliding) {
    const speed = playerState.isGrounded ? config.playerSpeed : config.playerSpeed * 0.92;
    // DELTA-TIME: Friction decay must use pow for frame-independence
    const friction = playerState.isGrounded ? Math.pow(0.72, timeScale) : Math.pow(0.88, timeScale);

    if (keys.left || gpState.left) {
      playerState.velX = -speed;
      if (marioLeftTex) playerMesh.material.map = marioLeftTex;
      facingRight = false;
      setFacingRight(false);
    } else if (keys.right || gpState.right) {
      playerState.velX = speed;
      if (marioRightTex) playerMesh.material.map = marioRightTex;
      facingRight = true;
      setFacingRight(true);
    } else {
      playerState.velX *= friction;
    }

    // Reset rotation and scale smoothly when not sliding
    playerMesh.rotation.z *= Math.pow(0.85, timeScale); // Smooth return
  }

  // ══════════════════════════════════════════
  //  PHYSICS — X axis (DELTA-TIME: scale velocity by timeScale)
  // ══════════════════════════════════════════
  let nextX = playerMesh.position.x + playerState.velX * timeScale;
  let nextY = playerMesh.position.y;

  let cX = checkCollisions(nextX, playerMesh.position.y, playerState, playerMesh.position);
  if (cX.hitX) {
    playerState.velX = 0;
    if (playerState.isSliding) {
      // Hitting a wall ends the slide with impact effect
      playerState.isSliding = false;
      slideTimer = 0;
      const dir = facingRight ? 1 : -1;
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 6, -dir);
      spawnGroundSparks(currentScene, playerMesh.position.x, playerMesh.position.y, dir, 6);
      slideScreenShake = 0.1;
    }
    if (nextX > playerMesh.position.x) nextX = cX.wallX - config.playerSize / 2 - 0.01;
    else nextX = cX.wallX + config.playerSize / 2 + 0.01;
  }
  playerMesh.position.x = nextX;

  // ══════════════════════════════════════════
  //  PHYSICS — Y axis (DELTA-TIME: gravity and velocity scaled)
  // ══════════════════════════════════════════
  playerState.velY += config.gravity * timeScale;
  if (playerState.velY < config.maxFallSpeed) playerState.velY = config.maxFallSpeed;
  
  nextY = playerMesh.position.y + playerState.velY * timeScale;

  let cY = checkCollisions(playerMesh.position.x, nextY, playerState, playerMesh.position);
  playerState.isGrounded = false;

  if (cY.hitY) {
    playerState.velY = 0;
    if (cY.groundY !== null) { 
      nextY = cY.groundY + config.playerSize / 2;
      playerState.isGrounded = true;
    } else if (cY.ceilY !== null) {
      nextY = cY.ceilY - config.playerSize / 2;
      handleMysteryBlockHit(cY.ceilY, playerMesh.position.x, currentScene);
    }
  }
  playerMesh.position.y = nextY;

  // ── Landing effect: dust puff when landing from a fall ──
  if (wasInAir && playerState.isGrounded) {
    spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 4, 0);
  }
  wasInAir = currentlyInAir;

  // Respawn if fell off
  if (playerMesh.position.y < -5) {
    playerMesh.position.set(4, 4, 0.1);
    playerState.velY = 0;
    playerState.isSliding = false;
    slideTimer = 0;
    slideComboCount = 0;
  }

  // ── Running dust particles (when moving fast on ground) ──
  if (playerState.isGrounded && !playerState.isSliding && Math.abs(playerState.velX) > config.playerSpeed * 0.7) {
    runDustTimer += dt;
    if (runDustTimer > 0.25) { // PERF: Increased from 0.16 to 0.25
      runDustTimer = 0;
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 1, facingRight ? 1 : -1);
    }
  } else {
    runDustTimer = 0;
  }

  // ── Slide ready indicator fade-out ──
  if (slideReadyMesh && slideReadyMesh.material.opacity > 0 && !(playerState.isGrounded && slideCooldown <= 0 && !playerState.isSliding && (keys.down || gpState.down))) {
    slideReadyMesh.material.opacity *= Math.pow(0.9, timeScale); // Fade out
  }

  // ══════════════════════════════════════════
  //  VISUAL EFFECTS
  // ══════════════════════════════════════════

  // ── Slide ready indicator ──
  if (slideReadyMesh) {
    slideReadyMesh.position.x = playerMesh.position.x;
    slideReadyMesh.position.y = playerMesh.position.y - config.playerSize * 0.75;
    slideReadyMesh.position.z = 0.12;

    if (playerState.isGrounded && slideCooldown <= 0 && !playerState.isSliding && (keys.down || gpState.down)) {
      slideReadyMesh.material.opacity = 0.5 + Math.sin(now * 0.01) * 0.3;
      slideReadyMesh.scale.y = 0.8 + Math.sin(now * 0.012) * 0.2;
    } else {
      slideReadyMesh.material.opacity *= Math.pow(0.9, timeScale); // Fade out
    }
  }

  // ── Star power visual effects ──
  const st = getStarTimer();
  if (st > 0 && starGlowMesh) {
    starGlowMesh.visible = true;
    starGlowMesh.position.copy(playerMesh.position);
    starGlowMesh.position.z = 0.05;
    starGlowMesh.material.opacity = 0.4 + Math.sin(now * 0.01) * 0.2;

    // Rainbow tint during star power (using color property instead of emissive)
    const hue = (now * 0.003) % 1;
    _hslColor.setHSL(hue, 0.8, 0.7);
    playerMesh.material.color.copy(_hslColor);
    
    // Pulsing scale
    const pulse = 1 + Math.sin(now * 0.008) * 0.05;
    starGlowMesh.scale.set(pulse * 1.2, pulse * 1.2, 1);
  } else {
    if (starGlowMesh) {
      starGlowMesh.visible = false;
    }
    playerMesh.material.color.setHex(0xffffff); // Reset to white (normal tint)
  }

  // ── Mega mushroom visual effects ──
  const mt = getMegaTimer();
  if (mt > 0 && !playerState.isSliding) {
    const megaScale = 1.5;
    playerMesh.scale.set(megaScale, megaScale, 1);
    // Purple glow
    if (st <= 0) {
      playerMesh.material.color.copy(COLOR_EMISSIVE_PURPLE);
    }
  } else if (!playerState.isSliding) {
    if (st <= 0) {
      playerMesh.scale.set(1, 1, 1);
      playerMesh.material.color.setHex(0xffffff); // Reset
    }
  }

  // ── Fire power subtle glow ──
  if (hasFirePower() && st <= 0 && mt <= 0) {
    playerMesh.material.color.copy(COLOR_EMISSIVE_FIRE);
  }

  // ── Slide glow effect — golden-orange burst with combo scaling ──
  if (playerState.isSliding && st <= 0) {
    const comboIntensity = Math.min(slideComboCount * 0.15, 0.5);
    const baseColor = slideComboCount > 2 ? COLOR_EMISSIVE_SLIDE_RED : COLOR_EMISSIVE_SLIDE_ORANGE;
    playerMesh.material.color.copy(baseColor);
  }
}
