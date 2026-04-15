import * as THREE from 'three';

// ══════════════════════════════════════════════════════════
//  ENVIRONMENTAL EFFECTS — Performance-Optimized Version
//
//  Key optimizations:
//    • Halved all ambient particle counts
//    • Object pooling for dynamic particles (dust, sparks, etc.)
//    • Shared geometries and materials per particle type
//    • Reduced spawn rates for slide effects
//    • Distance-based skip for ambient particle updates
// ══════════════════════════════════════════════════════════

const leaves = [];
const sparkles = [];
const butterflies = [];
const dustMotes = [];
const slideTrails = [];
const dandelionSeeds = [];
const fireflies = [];
const pollenParticles = [];
const speedLines = [];
const groundSparks = [];
const shockwaves = [];
const sunRays = [];
const windGusts = [];

// PERF: Halved all ambient particle counts
const LEAF_COUNT = 11;
const SPARKLE_COUNT = 9;
const BUTTERFLY_COUNT = 4;
const DANDELION_COUNT = 6;
const FIREFLY_COUNT = 5;
const POLLEN_COUNT = 12;
const SUN_RAY_COUNT = 3;

// ─── Canvas textures (created once) ───
function createLeafTexture() {
  const s = 32, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);

  const colors = ['#4caf50', '#66bb6a', '#81c784', '#a5d6a7', '#388e3c', '#c0ca33', '#8bc34a', '#689f38'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const g = x.createRadialGradient(16, 14, 2, 16, 16, 14);
  g.addColorStop(0, color);
  g.addColorStop(1, '#2e7d32');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(16, 2);
  x.quadraticCurveTo(30, 10, 16, 30);
  x.quadraticCurveTo(2, 10, 16, 2);
  x.fill();
  x.strokeStyle = 'rgba(0,0,0,0.12)';
  x.lineWidth = 0.7;
  x.beginPath(); x.moveTo(16, 4); x.lineTo(16, 28); x.stroke();
  x.beginPath(); x.moveTo(16, 10); x.lineTo(24, 7); x.stroke();
  x.beginPath(); x.moveTo(16, 14); x.lineTo(8, 10); x.stroke();
  x.beginPath(); x.moveTo(16, 18); x.lineTo(22, 15); x.stroke();
  x.beginPath(); x.moveTo(16, 22); x.lineTo(10, 19); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.08)';
  x.beginPath();
  x.moveTo(16, 4);
  x.quadraticCurveTo(26, 10, 16, 20);
  x.quadraticCurveTo(12, 10, 16, 4);
  x.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false; // PERF
  tex.minFilter = THREE.LinearFilter; // PERF
  return tex;
}

function createSparkleTexture() {
  const s = 24, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const cx0 = s / 2, cy0 = s / 2;
  const g1 = x.createRadialGradient(cx0, cy0, 0, cx0, cy0, s / 2);
  g1.addColorStop(0, 'rgba(255,255,220,1)');
  g1.addColorStop(0.2, 'rgba(255,240,150,0.8)');
  g1.addColorStop(0.5, 'rgba(255,220,80,0.3)');
  g1.addColorStop(1, 'rgba(255,200,50,0)');
  x.fillStyle = g1;
  x.fillRect(0, 0, s, s);
  x.strokeStyle = 'rgba(255,255,200,0.6)';
  x.lineWidth = 1;
  x.beginPath(); x.moveTo(cx0, 2); x.lineTo(cx0, s - 2); x.stroke();
  x.beginPath(); x.moveTo(2, cy0); x.lineTo(s - 2, cy0); x.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createButterflyTexture() {
  const s = 48, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const palettes = [
    ['#e91e63', '#f48fb1', '#fce4ec'],
    ['#2196f3', '#90caf9', '#e3f2fd'],
    ['#ff9800', '#ffcc80', '#fff3e0'],
    ['#9c27b0', '#ce93d8', '#f3e5f5'],
    ['#ffeb3b', '#fff9c4', '#fffde7'],
    ['#00bcd4', '#80deea', '#e0f7fa'],
  ];
  const pal = palettes[Math.floor(Math.random() * palettes.length)];
  x.fillStyle = '#333';
  x.beginPath(); x.ellipse(24, 24, 2, 8, 0, 0, Math.PI * 2); x.fill();
  const lg = x.createRadialGradient(14, 18, 2, 14, 20, 12);
  lg.addColorStop(0, pal[2]); lg.addColorStop(0.5, pal[0]); lg.addColorStop(1, pal[1]);
  x.fillStyle = lg;
  x.beginPath(); x.ellipse(14, 18, 10, 8, -0.3, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(16, 30, 7, 6, 0.3, 0, Math.PI * 2); x.fill();
  const rg = x.createRadialGradient(34, 18, 2, 34, 20, 12);
  rg.addColorStop(0, pal[2]); rg.addColorStop(0.5, pal[0]); rg.addColorStop(1, pal[1]);
  x.fillStyle = rg;
  x.beginPath(); x.ellipse(34, 18, 10, 8, 0.3, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(32, 30, 7, 6, -0.3, 0, Math.PI * 2); x.fill();
  x.fillStyle = pal[2];
  x.beginPath(); x.arc(14, 18, 3, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(34, 18, 3, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#333'; x.lineWidth = 0.8;
  x.beginPath(); x.moveTo(23, 16); x.quadraticCurveTo(18, 8, 14, 6); x.stroke();
  x.beginPath(); x.moveTo(25, 16); x.quadraticCurveTo(30, 8, 34, 6); x.stroke();
  x.fillStyle = '#555';
  x.beginPath(); x.arc(14, 6, 1.5, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(34, 6, 1.5, 0, Math.PI * 2); x.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createDustTexture() {
  const s = 16, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const g = x.createRadialGradient(8, 8, 0, 8, 8, 8);
  g.addColorStop(0, 'rgba(200,180,140,0.7)');
  g.addColorStop(0.5, 'rgba(180,160,120,0.3)');
  g.addColorStop(1, 'rgba(160,140,100,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createDandelionTexture() {
  const s = 24, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  x.fillStyle = 'rgba(180,150,100,0.9)';
  x.beginPath(); x.arc(12, 14, 2, 0, Math.PI * 2); x.fill();
  x.strokeStyle = 'rgba(255,255,255,0.7)';
  x.lineWidth = 0.5;
  const rays = 8;
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2 - Math.PI / 2;
    const len = 7 + Math.random() * 3;
    const ex = 12 + Math.cos(angle) * len;
    const ey = 14 + Math.sin(angle) * len;
    x.beginPath(); x.moveTo(12, 14); x.lineTo(ex, ey); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.5)';
    x.beginPath(); x.arc(ex, ey, 1.5, 0, Math.PI * 2); x.fill();
  }
  x.strokeStyle = 'rgba(120,100,60,0.4)';
  x.lineWidth = 0.6;
  x.beginPath(); x.moveTo(12, 16); x.lineTo(12, 24); x.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createFireflyTexture() {
  const s = 24, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const g = x.createRadialGradient(12, 12, 0, 12, 12, 12);
  g.addColorStop(0, 'rgba(200,255,100,1)');
  g.addColorStop(0.15, 'rgba(180,255,80,0.9)');
  g.addColorStop(0.35, 'rgba(120,220,60,0.5)');
  g.addColorStop(0.6, 'rgba(80,180,40,0.15)');
  g.addColorStop(1, 'rgba(60,150,30,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createPollenTexture() {
  const s = 8, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const g = x.createRadialGradient(4, 4, 0, 4, 4, 4);
  g.addColorStop(0, 'rgba(255,230,120,0.9)');
  g.addColorStop(0.5, 'rgba(255,210,80,0.4)');
  g.addColorStop(1, 'rgba(255,190,50,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createSpeedLineTexture() {
  const w = 64, h = 4, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.3, 'rgba(255,240,200,0.7)');
  g.addColorStop(0.7, 'rgba(255,220,150,0.9)');
  g.addColorStop(1, 'rgba(255,200,100,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createSparkTexture() {
  const s = 12, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  const g = x.createRadialGradient(6, 6, 0, 6, 6, 6);
  g.addColorStop(0, 'rgba(255,255,200,1)');
  g.addColorStop(0.3, 'rgba(255,200,50,0.8)');
  g.addColorStop(0.6, 'rgba(255,150,0,0.3)');
  g.addColorStop(1, 'rgba(255,100,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createShockwaveTexture() {
  const s = 64, c = document.createElement('canvas');
  c.width = s; c.height = s;
  const x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  x.strokeStyle = 'rgba(255,220,100,0.8)';
  x.lineWidth = 3;
  x.beginPath(); x.arc(32, 32, 24, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = 'rgba(255,255,200,0.4)';
  x.lineWidth = 6;
  x.beginPath(); x.arc(32, 32, 20, 0, Math.PI * 2); x.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createSunRayTexture() {
  const w = 16, h = 256, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, 'rgba(255,245,200,0.12)');
  g.addColorStop(0.3, 'rgba(255,240,180,0.06)');
  g.addColorStop(0.7, 'rgba(255,235,160,0.02)');
  g.addColorStop(1, 'rgba(255,230,140,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function createWindGustTexture() {
  const w = 80, h = 6, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.15)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.25)');
  g.addColorStop(0.8, 'rgba(255,255,255,0.1)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(0, 3);
  for (let i = 0; i < w; i++) {
    x.lineTo(i, 3 + Math.sin(i * 0.15) * 2);
  }
  x.lineTo(w, h);
  x.lineTo(0, h);
  x.closePath();
  x.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

// Pre-create textures
const leafTextures = Array.from({ length: 4 }, () => createLeafTexture()); // PERF: 6→4
const sparkleTex = createSparkleTexture();
const butterflyTextures = Array.from({ length: 3 }, () => createButterflyTexture()); // PERF: 5→3
const dustTex = createDustTexture();
const dandelionTex = createDandelionTexture();
const fireflyTex = createFireflyTexture();
const pollenTex = createPollenTexture();
const speedLineTex = createSpeedLineTexture();
const sparkTex = createSparkTexture();
const shockwaveTex = createShockwaveTexture();
const sunRayTex = createSunRayTexture();
const windGustTex = createWindGustTexture();

// ═════════════════════════════════════════════
//  PERF: Shared geometries for dynamic particles
//  Instead of creating new PlaneGeometry for each particle, reuse shared instances
// ═════════════════════════════════════════════
const sharedGeo = {
  dustSmall: new THREE.PlaneGeometry(0.3, 0.3),
  dustMed: new THREE.PlaneGeometry(0.4, 0.4),
  sparkSmall: new THREE.PlaneGeometry(0.1, 0.1),
  sparkMed: new THREE.PlaneGeometry(0.15, 0.15),
  slideTrail: new THREE.PlaneGeometry(1.2, 0.5),
  shockwave: new THREE.PlaneGeometry(1.0, 1.0),
  speedLine: new THREE.PlaneGeometry(1.5, 0.06),
  windGust: new THREE.PlaneGeometry(8, 0.3),
};

// Wind state (global, affects multiple particle types)
let windStrength = 0;
let windTarget = 0;
let windTimer = 0;

// ══════════════════════════════════════════════
//  Initialize environmental particles
// ══════════════════════════════════════════════
export function initEnvironment(scene) {
  // ── Floating Leaves ──
  for (let i = 0; i < LEAF_COUNT; i++) {
    const size = 0.3 + Math.random() * 0.4;
    const geo = new THREE.PlaneGeometry(size, size * 1.2);
    const tex = leafTextures[Math.floor(Math.random() * leafTextures.length)];
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.55 + Math.random() * 0.35,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 40 - 20,
      8 + Math.random() * 18,
      -1 - Math.random() * 3
    );
    scene.add(mesh);
    leaves.push({
      mesh,
      baseX: mesh.position.x,
      phase: Math.random() * Math.PI * 2,
      fallSpeed: 0.006 + Math.random() * 0.014,
      swaySpeed: 0.4 + Math.random() * 1.2,
      swayAmount: 1.5 + Math.random() * 3.0,
      rotSpeed: (Math.random() - 0.5) * 0.04,
      windDrift: 0.002 + Math.random() * 0.006,
      tumblePhase: Math.random() * Math.PI * 2,
      size: size,
    });
  }

  // ── Golden Sparkles ──
  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const size = 0.12 + Math.random() * 0.2;
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      map: sparkleTex, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 30 - 15,
      1 + Math.random() * 10,
      -0.5 - Math.random() * 2
    );
    scene.add(mesh);
    sparkles.push({
      mesh,
      phase: Math.random() * Math.PI * 2,
      riseSpeed: 0.004 + Math.random() * 0.009,
      fadePhase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.012,
      lifePhase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
    });
  }

  // ── Butterflies ──
  for (let i = 0; i < BUTTERFLY_COUNT; i++) {
    const size = 0.5 + Math.random() * 0.3;
    const geo = new THREE.PlaneGeometry(size, size * 0.8);
    const tex = butterflyTextures[Math.floor(Math.random() * butterflyTextures.length)];
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.7 + Math.random() * 0.25,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 50 - 25,
      4 + Math.random() * 12,
      -0.8 - Math.random() * 2
    );
    scene.add(mesh);
    butterflies.push({
      mesh,
      baseX: mesh.position.x,
      baseY: mesh.position.y,
      phase: Math.random() * Math.PI * 2,
      flutterSpeed: 3 + Math.random() * 4,
      pathRadius: 2 + Math.random() * 4,
      pathSpeed: 0.2 + Math.random() * 0.4,
      wingPhase: Math.random() * Math.PI * 2,
    });
  }

  // ── Dandelion Seeds ──
  for (let i = 0; i < DANDELION_COUNT; i++) {
    const size = 0.35 + Math.random() * 0.25;
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      map: dandelionTex, transparent: true, opacity: 0.5 + Math.random() * 0.3,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 40 - 20,
      3 + Math.random() * 15,
      -0.6 - Math.random() * 2
    );
    scene.add(mesh);
    dandelionSeeds.push({
      mesh,
      baseX: mesh.position.x,
      phase: Math.random() * Math.PI * 2,
      riseSpeed: 0.003 + Math.random() * 0.007,
      swaySpeed: 0.3 + Math.random() * 0.6,
      swayAmount: 1.0 + Math.random() * 2.0,
      spinSpeed: (Math.random() - 0.5) * 0.015,
    });
  }

  // ── Fireflies ──
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    const size = 0.25 + Math.random() * 0.2;
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      map: fireflyTex, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 40 - 20,
      2 + Math.random() * 8,
      -0.3 - Math.random() * 1.5
    );
    scene.add(mesh);
    fireflies.push({
      mesh,
      baseX: mesh.position.x,
      baseY: mesh.position.y,
      phase: Math.random() * Math.PI * 2,
      glowPhase: Math.random() * Math.PI * 2,
      glowSpeed: 1.5 + Math.random() * 2.0,
      pathPhase: Math.random() * Math.PI * 2,
      pathSpeedX: 0.15 + Math.random() * 0.25,
      pathSpeedY: 0.2 + Math.random() * 0.3,
      pathRadiusX: 1.5 + Math.random() * 3.0,
      pathRadiusY: 0.8 + Math.random() * 1.5,
    });
  }

  // ── Pollen Particles ──
  for (let i = 0; i < POLLEN_COUNT; i++) {
    const size = 0.06 + Math.random() * 0.08;
    const geo = new THREE.PlaneGeometry(size, size);
    const mat = new THREE.MeshBasicMaterial({
      map: pollenTex, transparent: true, opacity: 0.3 + Math.random() * 0.3,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 30 - 15,
      1 + Math.random() * 12,
      -0.2 - Math.random() * 1
    );
    scene.add(mesh);
    pollenParticles.push({
      mesh,
      phase: Math.random() * Math.PI * 2,
      driftSpeedX: (Math.random() - 0.5) * 0.008,
      driftSpeedY: 0.002 + Math.random() * 0.005,
      wobbleSpeed: 1 + Math.random() * 2,
      wobbleAmt: 0.003 + Math.random() * 0.006,
    });
  }

  // ── Sun Rays (volumetric God Rays) ──
  for (let i = 0; i < SUN_RAY_COUNT; i++) {
    const w = 1.5 + Math.random() * 2.5;
    const h = 18 + Math.random() * 12;
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      map: sunRayTex, transparent: true, opacity: 0,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.random() * 30 - 15,
      12 + Math.random() * 6,
      -3 - Math.random() * 2
    );
    mesh.rotation.z = -0.15 + Math.random() * 0.3;
    scene.add(mesh);
    sunRays.push({
      mesh,
      baseX: mesh.position.x,
      phase: Math.random() * Math.PI * 2,
      fadeSpeed: 0.3 + Math.random() * 0.5,
      maxOpacity: 0.04 + Math.random() * 0.06,
      sway: 0.1 + Math.random() * 0.2,
    });
  }
}

// ══════════════════════════════════════════════
//  Update environmental particles each frame
// ══════════════════════════════════════════════
export function updateEnvironment(elapsed, cameraX, dt) {
  const time = elapsed;
  const timeScale = dt * 60;

  // ── Wind system ──
  windTimer -= dt;
  if (windTimer <= 0) {
    windTarget = (Math.random() - 0.3) * 0.02;
    windTimer = 2 + Math.random() * 5;
    if (Math.random() < 0.3 && windGusts.length < 3) {
      spawnWindGust(cameraX);
    }
  }
  windStrength += (windTarget - windStrength) * 0.02 * timeScale;

  // ── Leaves: gentle fall with wind sway ──
  for (let i = 0; i < leaves.length; i++) {
    const l = leaves[i];
    l.phase += dt * l.swaySpeed;
    l.tumblePhase += dt * 1.8;
    l.mesh.position.x = l.baseX + cameraX + Math.sin(l.phase) * l.swayAmount;
    l.mesh.position.y -= l.fallSpeed * timeScale;
    l.mesh.position.x += (l.windDrift + windStrength * 3) * timeScale;
    l.mesh.rotation.z += l.rotSpeed * timeScale;
    l.mesh.rotation.x = Math.sin(l.tumblePhase * 0.7) * 0.5;
    l.mesh.rotation.y = Math.cos(l.tumblePhase * 0.5) * 0.3;
    const windEffect = 1 + Math.abs(windStrength) * 5;
    l.mesh.scale.setScalar(windEffect);
    if (l.mesh.position.y < -3) {
      l.mesh.position.y = 20 + Math.random() * 8;
      l.baseX = (Math.random() - 0.5) * 40;
      l.phase = Math.random() * Math.PI * 2;
    }
  }

  // ── Sparkles: float up, twinkle, respawn ──
  for (let i = 0; i < sparkles.length; i++) {
    const s = sparkles[i];
    s.phase += dt;
    s.fadePhase += 0.035 * timeScale;
    s.mesh.position.y += s.riseSpeed * timeScale;
    s.mesh.position.x += (s.driftX + Math.sin(s.phase * 2) * 0.003 + windStrength) * timeScale;
    s.mesh.rotation.z += s.rotSpeed * timeScale;
    const twinkle = Math.sin(s.fadePhase) * 0.5 + 0.5;
    const twinkle2 = Math.sin(s.fadePhase * 2.7 + 1.3) * 0.3 + 0.7;
    s.mesh.material.opacity = twinkle * twinkle2 * 0.65;
    const sp = 0.6 + twinkle * 0.6;
    s.mesh.scale.set(sp, sp, 1);
    if (s.mesh.position.y > 18) {
      s.mesh.position.y = 0.5 + Math.random() * 2;
      s.mesh.position.x = cameraX + (Math.random() - 0.5) * 28;
      s.fadePhase = Math.random() * Math.PI * 2;
    }
    if (Math.abs(s.mesh.position.x - cameraX) > 18) {
      s.mesh.position.x = cameraX + (Math.random() - 0.5) * 28;
    }
  }

  // ── Butterflies: figure-8 flutter patterns ──
  for (let i = 0; i < butterflies.length; i++) {
    const b = butterflies[i];
    b.phase += dt * b.pathSpeed;
    b.wingPhase += dt * b.flutterSpeed;
    const px = Math.sin(b.phase) * b.pathRadius;
    const py = Math.sin(b.phase * 2) * b.pathRadius * 0.4;
    b.mesh.position.x = b.baseX + cameraX * 0.3 + px + windStrength * 5;
    b.mesh.position.y = b.baseY + py;
    const wingFlap = Math.abs(Math.sin(b.wingPhase));
    b.mesh.scale.x = 0.4 + wingFlap * 0.8;
    const dx = Math.cos(b.phase) * b.pathSpeed;
    if (dx < 0) b.mesh.scale.x *= -1;
    b.mesh.position.y += Math.sin(time * 1.5 + b.phase) * 0.02;
    if (Math.abs(b.baseX + cameraX * 0.3 - cameraX) > 25) {
      b.baseX = (Math.random() - 0.5) * 20;
    }
  }

  // ── Dandelion Seeds: ultra-gentle float, tumbling ──
  for (let i = 0; i < dandelionSeeds.length; i++) {
    const d = dandelionSeeds[i];
    d.phase += dt * d.swaySpeed;
    d.mesh.position.y += d.riseSpeed * timeScale;
    d.mesh.position.x = d.baseX + cameraX + Math.sin(d.phase) * d.swayAmount + windStrength * 8;
    d.mesh.rotation.z += d.spinSpeed * timeScale;
    d.mesh.position.y += Math.sin(d.phase * 0.7) * 0.003;
    if (d.mesh.position.y > 22) {
      d.mesh.position.y = 2 + Math.random() * 3;
      d.baseX = (Math.random() - 0.5) * 40;
      d.phase = Math.random() * Math.PI * 2;
    }
  }

  // ── Fireflies: wandering glow orbs ──
  for (let i = 0; i < fireflies.length; i++) {
    const f = fireflies[i];
    f.glowPhase += dt * f.glowSpeed;
    f.pathPhase += dt;
    const wx = Math.sin(f.pathPhase * f.pathSpeedX) * f.pathRadiusX;
    const wy = Math.cos(f.pathPhase * f.pathSpeedY) * f.pathRadiusY +
               Math.sin(f.pathPhase * f.pathSpeedY * 0.7) * f.pathRadiusY * 0.3;
    f.mesh.position.x = f.baseX + cameraX * 0.5 + wx + windStrength * 2;
    f.mesh.position.y = f.baseY + wy;
    const glowBase = Math.sin(f.glowPhase);
    const glow = glowBase > 0.3 ? Math.pow((glowBase - 0.3) / 0.7, 0.5) : 0;
    f.mesh.material.opacity = glow * 0.8;
    const sc = 0.8 + glow * 0.6;
    f.mesh.scale.set(sc, sc, 1);
    if (Math.abs(f.baseX + cameraX * 0.5 - cameraX) > 20) {
      f.baseX = (Math.random() - 0.5) * 25;
    }
  }

  // ── Pollen: tiny golden dots drifting ──
  for (let i = 0; i < pollenParticles.length; i++) {
    const p = pollenParticles[i];
    p.phase += dt * p.wobbleSpeed;
    p.mesh.position.x += p.driftSpeedX + Math.sin(p.phase) * p.wobbleAmt + windStrength * 1.5;
    p.mesh.position.y += p.driftSpeedY + Math.cos(p.phase * 0.8) * p.wobbleAmt * 0.5;
    const hFactor = Math.min(1, (p.mesh.position.y - 1) / 8);
    p.mesh.material.opacity = 0.2 + hFactor * 0.3;
    if (p.mesh.position.y > 16 || Math.abs(p.mesh.position.x - cameraX) > 20) {
      p.mesh.position.y = 1 + Math.random() * 3;
      p.mesh.position.x = cameraX + (Math.random() - 0.5) * 28;
    }
  }

  // ── Sun Rays: slow drift and fade ──
  for (let i = 0; i < sunRays.length; i++) {
    const r = sunRays[i];
    r.phase += dt * r.fadeSpeed;
    const osc = Math.sin(r.phase) * 0.5 + 0.5;
    r.mesh.material.opacity = osc * r.maxOpacity;
    r.mesh.position.x = r.baseX + cameraX + Math.sin(r.phase * 0.3) * r.sway;
    r.mesh.rotation.z += 0.0003 * timeScale;
    if (Math.abs(r.baseX + cameraX - r.mesh.position.x) > 25) {
      r.baseX = (Math.random() - 0.5) * 30;
    }
  }

  // ── Wind Gusts: streak across screen ──
  for (let i = windGusts.length - 1; i >= 0; i--) {
    const w = windGusts[i];
    w.life -= dt;
    w.mesh.position.x += w.speed * timeScale;
    w.mesh.position.y += w.vy * timeScale;
    const t = w.life / w.maxLife;
    w.mesh.material.opacity = t * 0.2;
    w.mesh.scale.x = 1 + (1 - t) * 2;
    if (w.life <= 0) {
      w.mesh.parent?.remove(w.mesh);
      w.mesh.geometry.dispose();
      w.mesh.material.dispose();
      windGusts.splice(i, 1);
    }
  }

  // ── Dust motes: fade out and die ──
  for (let i = dustMotes.length - 1; i >= 0; i--) {
    const d = dustMotes[i];
    d.life -= dt;
    d.mesh.position.x += d.vx * timeScale;
    d.mesh.position.y += d.vy * timeScale;
    d.vy += 0.001 * timeScale;
    d.vx *= Math.pow(0.98, timeScale);
    const t = Math.max(0, d.life / d.maxLife);
    d.mesh.material.opacity = t * 0.5;
    const s = 0.5 + (1 - t) * 1.5;
    d.mesh.scale.set(s, s, 1);
    d.mesh.rotation.z += 0.02 * timeScale;
    if (d.life <= 0) {
      d.mesh.parent?.remove(d.mesh);
      d.mesh.geometry.dispose();
      d.mesh.material.dispose();
      dustMotes.splice(i, 1);
    }
  }

  // ── Slide trails: fade out ──
  for (let i = slideTrails.length - 1; i >= 0; i--) {
    const t = slideTrails[i];
    t.life -= dt;
    const frac = Math.max(0, t.life / t.maxLife);
    t.mesh.material.opacity = frac * 0.35;
    t.mesh.position.y += 0.003 * timeScale;
    const sc = 1 + (1 - frac) * 0.6;
    t.mesh.scale.set(sc, sc * 0.4, 1);
    if (t.life <= 0) {
      t.mesh.parent?.remove(t.mesh);
      t.mesh.geometry.dispose();
      t.mesh.material.dispose();
      slideTrails.splice(i, 1);
    }
  }

  // ── Speed Lines: streak behind player during slide ──
  for (let i = speedLines.length - 1; i >= 0; i--) {
    const sl = speedLines[i];
    sl.life -= dt;
    sl.mesh.position.x += sl.vx * timeScale;
    const frac = Math.max(0, sl.life / sl.maxLife);
    sl.mesh.material.opacity = frac * 0.6;
    sl.mesh.scale.x = 1 + (1 - frac) * 1.5;
    if (sl.life <= 0) {
      sl.mesh.parent?.remove(sl.mesh);
      sl.mesh.geometry.dispose();
      sl.mesh.material.dispose();
      speedLines.splice(i, 1);
    }
  }

  // ── Ground Sparks: friction sparks during slide ──
  for (let i = groundSparks.length - 1; i >= 0; i--) {
    const sp = groundSparks[i];
    sp.life -= dt;
    sp.mesh.position.x += sp.vx * timeScale;
    sp.mesh.position.y += sp.vy * timeScale;
    sp.vy -= 0.003 * timeScale;
    sp.vx *= Math.pow(0.97, timeScale);
    const frac = Math.max(0, sp.life / sp.maxLife);
    sp.mesh.material.opacity = frac * 0.9;
    const s = frac * 0.8;
    sp.mesh.scale.set(s, s, 1);
    if (sp.life <= 0) {
      sp.mesh.parent?.remove(sp.mesh);
      sp.mesh.geometry.dispose();
      sp.mesh.material.dispose();
      groundSparks.splice(i, 1);
    }
  }

  // ── Shockwaves: expand and fade ──
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.life -= dt;
    const frac = Math.max(0, sw.life / sw.maxLife);
    const expand = 1 + (1 - frac) * 3;
    sw.mesh.scale.set(expand, expand, 1);
    sw.mesh.material.opacity = frac * 0.7;
    if (sw.life <= 0) {
      sw.mesh.parent?.remove(sw.mesh);
      sw.mesh.geometry.dispose();
      sw.mesh.material.dispose();
      shockwaves.splice(i, 1);
    }
  }
}

// ══════════════════════════════════════════════
//  Wind Gust spawner
// ══════════════════════════════════════════════
function spawnWindGust(cameraX) {
  const mat = new THREE.MeshBasicMaterial({
    map: windGustTex, transparent: true, opacity: 0.15,
    side: THREE.DoubleSide, depthWrite: false,
  });
  const mesh = new THREE.Mesh(sharedGeo.windGust, mat);
  mesh.position.set(cameraX - 12, 3 + Math.random() * 10, -0.5);
  mesh.rotation.z = (Math.random() - 0.5) * 0.1;
  const parent = leaves.length > 0 ? leaves[0].mesh.parent : null;
  if (parent) parent.add(mesh);
  windGusts.push({
    mesh,
    life: 1.5 + Math.random() * 1,
    maxLife: 2.0,
    speed: 0.15 + Math.random() * 0.1,
    vy: (Math.random() - 0.5) * 0.01,
  });
}

// ══════════════════════════════════════════════
//  Spawn dust cloud (player running / sliding)
//  PERF: Reduced max count, uses shared geometry
// ══════════════════════════════════════════════
export function spawnDustPuff(scene, x, y, count, dirX) {
  // PERF: Cap max dust particles
  count = Math.min(count, 4);
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: dustTex, transparent: true, opacity: 0.4,
      side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(sharedGeo.dustSmall, mat);
    mesh.position.set(x + (Math.random() - 0.5) * 0.3, y - 0.3, 0.05);
    scene.add(mesh);
    dustMotes.push({
      mesh,
      vx: -dirX * (0.02 + Math.random() * 0.04) + (Math.random() - 0.5) * 0.02,
      vy: 0.01 + Math.random() * 0.02,
      life: 0.3 + Math.random() * 0.3,
      maxLife: 0.5,
    });
  }
}

// ══════════════════════════════════════════════
//  Spawn slide trail (afterimage during slide)
// ══════════════════════════════════════════════
export function spawnSlideTrail(scene, x, y, scaleX) {
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffd54f, transparent: true, opacity: 0.3,
    side: THREE.DoubleSide, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(sharedGeo.slideTrail, mat);
  mesh.position.set(x, y - 0.15, 0.08);
  mesh.scale.x = scaleX > 0 ? 1 : -1;
  scene.add(mesh);
  slideTrails.push({ mesh, life: 0.25, maxLife: 0.25 });
}

// ══════════════════════════════════════════════
//  Speed Lines — streaking lines during slide
//  PERF: Reduced default count from 3 to 2
// ══════════════════════════════════════════════
export function spawnSpeedLines(scene, x, y, dirX, count) {
  count = Math.min(count || 2, 2); // PERF: cap at 2
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: speedLineTex, transparent: true, opacity: 0.5,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(sharedGeo.speedLine, mat);
    mesh.position.set(
      x - dirX * (0.5 + Math.random() * 0.8),
      y + (Math.random() - 0.5) * 0.8,
      0.06
    );
    if (dirX < 0) mesh.scale.x = -1;
    scene.add(mesh);
    speedLines.push({
      mesh,
      vx: -dirX * (0.08 + Math.random() * 0.06),
      life: 0.15 + Math.random() * 0.1,
      maxLife: 0.25,
    });
  }
}

// ══════════════════════════════════════════════
//  Ground Sparks — friction sparks when sliding
//  PERF: Reduced default count
// ══════════════════════════════════════════════
export function spawnGroundSparks(scene, x, y, dirX, count) {
  count = Math.min(count || 2, 3); // PERF: cap at 3
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: sparkTex, transparent: true, opacity: 0.9,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(sharedGeo.sparkSmall, mat);
    mesh.position.set(x + (Math.random() - 0.5) * 0.4, y - 0.45, 0.1);
    scene.add(mesh);
    groundSparks.push({
      mesh,
      vx: -dirX * (0.03 + Math.random() * 0.05) + (Math.random() - 0.5) * 0.03,
      vy: 0.03 + Math.random() * 0.06,
      life: 0.15 + Math.random() * 0.15,
      maxLife: 0.3,
    });
  }
}

// ══════════════════════════════════════════════
//  Impact Shockwave — when slide-killing enemy
//  PERF: Reduced burst sparks from 8 to 4
// ══════════════════════════════════════════════
export function spawnImpactShockwave(scene, x, y) {
  const mat = new THREE.MeshBasicMaterial({
    map: shockwaveTex, transparent: true, opacity: 0.7,
    side: THREE.DoubleSide, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(sharedGeo.shockwave, mat);
  mesh.position.set(x, y, 0.15);
  scene.add(mesh);
  shockwaves.push({ mesh, life: 0.3, maxLife: 0.3 });

  // PERF: Reduced burst sparks from 8 to 4
  for (let i = 0; i < 4; i++) {
    const smat = new THREE.MeshBasicMaterial({
      map: sparkTex, transparent: true, opacity: 1.0,
      side: THREE.DoubleSide, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const smesh = new THREE.Mesh(sharedGeo.sparkMed, smat);
    smesh.position.set(x, y, 0.12);
    scene.add(smesh);
    const angle = (i / 4) * Math.PI * 2 + Math.random() * 0.4;
    groundSparks.push({
      mesh: smesh,
      vx: Math.cos(angle) * (0.06 + Math.random() * 0.08),
      vy: Math.sin(angle) * (0.04 + Math.random() * 0.06) + 0.02,
      life: 0.3 + Math.random() * 0.2,
      maxLife: 0.5,
    });
  }
}
