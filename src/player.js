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

export function setupPlayer(scene) {
  currentScene = scene;
  const textureLoader = new THREE.TextureLoader();
  marioLeftTex = textureLoader.load('assets/images/characters/mario_left.png');
  marioRightTex = textureLoader.load('assets/images/characters/mario_right.png');
  
  marioLeftTex.magFilter = THREE.NearestFilter;
  marioLeftTex.minFilter = THREE.NearestFilter;
  marioLeftTex.colorSpace = THREE.SRGBColorSpace;
  
  marioRightTex.magFilter = THREE.NearestFilter;
  marioRightTex.minFilter = THREE.NearestFilter;
  marioRightTex.colorSpace = THREE.SRGBColorSpace;

  const playerGeo = new THREE.PlaneGeometry(config.playerSize * 1.2, config.playerSize * 1.2);
  const playerMat = new THREE.MeshStandardMaterial({ 
    map: marioRightTex,
    transparent: true,
    alphaTest: 0.5,
    side: THREE.DoubleSide
  });
  playerMesh = new THREE.Mesh(playerGeo, playerMat);
  playerMesh.position.set(4, 4, 0.1); 
  playerMesh.castShadow = true;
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

export function updatePlayer() {
  if (!playerMesh) return;

  const dt = 0.016; // ~60fps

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
    slideScreenShake *= 0.88;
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
        (facingRight ? 1 : -1) * stretchX,
        squashY,
        1
      );

      // Dynamic rotation tilt — lean into the slide
      const tiltAmount = 0.2 * t;
      playerMesh.rotation.z = dir * -tiltAmount;

      // Offset position down slightly during slide (lower hitbox feel)
      // playerMesh.position.y -= 0.001;

      // Slide trail afterimages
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
    const friction = playerState.isGrounded ? 0.72 : 0.88;

    if (keys.left) {
      playerState.velX = -speed;
      playerMesh.material.map = marioLeftTex;
      facingRight = false;
      setFacingRight(false);
    } else if (keys.right) {
      playerState.velX = speed;
      playerMesh.material.map = marioRightTex;
      facingRight = true;
      setFacingRight(true);
    } else {
      playerState.velX *= friction;
    }

    // Reset rotation and scale smoothly when not sliding
    playerMesh.rotation.z *= 0.85; // Smooth return
  }

  // ══════════════════════════════════════════
  //  PHYSICS — X axis
  // ══════════════════════════════════════════
  let nextX = playerMesh.position.x + playerState.velX;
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
  //  PHYSICS — Y axis
  // ══════════════════════════════════════════
  playerState.velY += config.gravity;
  if (playerState.velY < config.maxFallSpeed) playerState.velY = config.maxFallSpeed;
  
  nextY = playerMesh.position.y + playerState.velY;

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
    if (runDustTimer > 0.16) {
      runDustTimer = 0;
      spawnDustPuff(currentScene, playerMesh.position.x, playerMesh.position.y, 1, facingRight ? 1 : -1);
    }
  } else {
    runDustTimer = 0;
  }

  // ══════════════════════════════════════════
  //  VISUAL EFFECTS
  // ══════════════════════════════════════════

  // ── Slide ready indicator ──
  if (slideReadyMesh) {
    slideReadyMesh.position.x = playerMesh.position.x;
    slideReadyMesh.position.y = playerMesh.position.y - config.playerSize * 0.75;
    slideReadyMesh.position.z = 0.12;

    if (playerState.isGrounded && slideCooldown <= 0 && !playerState.isSliding && keys.down) {
      // Show arrow when holding down and ready
      slideReadyMesh.material.opacity = 0.5 + Math.sin(Date.now() * 0.01) * 0.3;
      slideReadyMesh.scale.y = 0.8 + Math.sin(Date.now() * 0.012) * 0.2;
    } else {
      slideReadyMesh.material.opacity *= 0.9; // Fade out
    }
  }

  // ── Star power visual effects ──
  const st = getStarTimer();
  if (st > 0 && starGlowMesh) {
    starGlowMesh.visible = true;
    starGlowMesh.position.copy(playerMesh.position);
    starGlowMesh.position.z = 0.05;
    starGlowMesh.material.opacity = 0.4 + Math.sin(Date.now() * 0.01) * 0.2;

    // Rainbow tint during star power
    const hue = (Date.now() * 0.003) % 1;
    playerMesh.material.emissive = new THREE.Color().setHSL(hue, 1, 0.3);
    playerMesh.material.emissiveIntensity = 0.8;
    
    // Pulsing scale
    const pulse = 1 + Math.sin(Date.now() * 0.008) * 0.05;
    starGlowMesh.scale.set(pulse * 1.2, pulse * 1.2, 1);
  } else {
    if (starGlowMesh) {
      starGlowMesh.visible = false;
    }
    playerMesh.material.emissive = new THREE.Color(0x000000);
    playerMesh.material.emissiveIntensity = 0;
  }

  // ── Mega mushroom visual effects ──
  const mt = getMegaTimer();
  if (mt > 0 && !playerState.isSliding) {
    const megaScale = 1.5;
    playerMesh.scale.set(megaScale, megaScale, 1);
    // Purple glow
    if (st <= 0) {
      playerMesh.material.emissive = new THREE.Color(0x7b1fa2);
      playerMesh.material.emissiveIntensity = 0.3 + Math.sin(Date.now() * 0.005) * 0.15;
    }
  } else if (!playerState.isSliding) {
    if (st <= 0) {
      playerMesh.scale.set(1, 1, 1);
    }
  }

  // ── Fire power subtle glow ──
  if (hasFirePower() && st <= 0 && mt <= 0) {
    playerMesh.material.emissive = new THREE.Color(0xff5500);
    playerMesh.material.emissiveIntensity = 0.15 + Math.sin(Date.now() * 0.006) * 0.08;
  }

  // ── Slide glow effect — golden-orange burst with combo scaling ──
  if (playerState.isSliding && st <= 0) {
    const comboIntensity = Math.min(slideComboCount * 0.15, 0.5);
    const baseHue = slideComboCount > 2 ? 0xff4400 : 0xffa000;
    playerMesh.material.emissive = new THREE.Color(baseHue);
    playerMesh.material.emissiveIntensity = 0.4 + comboIntensity + Math.sin(Date.now() * 0.015) * 0.2;
  }
}
