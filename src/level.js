import * as THREE from 'three';
import { config } from './config.js';
import { groundTexture, wood1Texture, wood2Texture, wood3Texture, mysteryGoldTexture, mysteryNeonTexture, mysteryRuneTexture } from './atlas.js';
import { placeCoin } from './coin.js';
import { spawnGoomba, spawnSpike, spawnKoopa, spawnParaGoomba, spawnBulletLauncher } from './enemy.js';
import { spawnPowerup } from './powerup.js';

export const platforms = [];
export const mysteryBlocks = [];
let score = 0;

// ═══════════════════════════════════════════════
//  PERF: Spatial hash grid for O(1) collision lookups
//  Instead of iterating all 200+ platforms every frame,
//  we partition platforms into grid cells and only check nearby cells.
// ═══════════════════════════════════════════════
const GRID_CELL_SIZE = 4; // world units per cell
const spatialGrid = new Map(); // key: "cx,cy" → value: platform[]

function gridKey(cx, cy) { return cx + ',' + cy; }

function insertPlatformIntoGrid(p) {
  const halfW = p.width / 2, halfH = p.height / 2;
  const minCX = Math.floor((p.x - halfW) / GRID_CELL_SIZE);
  const maxCX = Math.floor((p.x + halfW) / GRID_CELL_SIZE);
  const minCY = Math.floor((p.y - halfH) / GRID_CELL_SIZE);
  const maxCY = Math.floor((p.y + halfH) / GRID_CELL_SIZE);
  for (let cx = minCX; cx <= maxCX; cx++) {
    for (let cy = minCY; cy <= maxCY; cy++) {
      const key = gridKey(cx, cy);
      if (!spatialGrid.has(key)) spatialGrid.set(key, []);
      spatialGrid.get(key).push(p);
    }
  }
}

// PERF: Query platforms near a world position (returns only relevant ones)
// Used by enemy.js and fireball.js to avoid iterating all platforms
export function getNearbyPlatforms(worldX, worldY, rangeX, rangeY) {
  rangeX = rangeX || 2;
  rangeY = rangeY || 2;
  const minCX = Math.floor((worldX - rangeX) / GRID_CELL_SIZE);
  const maxCX = Math.floor((worldX + rangeX) / GRID_CELL_SIZE);
  const minCY = Math.floor((worldY - rangeY) / GRID_CELL_SIZE);
  const maxCY = Math.floor((worldY + rangeY) / GRID_CELL_SIZE);
  const result = [];
  const seen = new Set();
  for (let cx = minCX; cx <= maxCX; cx++) {
    for (let cy = minCY; cy <= maxCY; cy++) {
      const cell = spatialGrid.get(gridKey(cx, cy));
      if (!cell) continue;
      for (let i = 0; i < cell.length; i++) {
        const p = cell[i];
        if (!seen.has(p)) {
          seen.add(p);
          result.push(p);
        }
      }
    }
  }
  return result;
}

// ── Materials (initialized once) ──
// MeshLambertMaterial — cheapest light-responsive shader (per-vertex lighting,
// NO specular). Only used here on BoxGeometry blocks where different face
// normals benefit from directional light depth shading.
// All sprites/particles/effects remain MeshBasicMaterial (zero lighting cost).
let mats = {};

function initMaterials() {
  mats = {
    G: new THREE.MeshLambertMaterial({ map: groundTexture }),
    B: new THREE.MeshLambertMaterial({ map: wood1Texture }),
    C: new THREE.MeshLambertMaterial({ map: wood2Texture }),
    P: new THREE.MeshLambertMaterial({ map: wood3Texture }),
    M: new THREE.MeshLambertMaterial({ map: mysteryGoldTexture }),
    N: new THREE.MeshLambertMaterial({ map: mysteryNeonTexture }),
    O: new THREE.MeshLambertMaterial({ map: mysteryRuneTexture }),
  };
}

// ══════════════════════════════════════════════
//  HELPERS — place blocks, coins, structures
// ══════════════════════════════════════════════
const bs = config.blockSize;

function placeBlockRun(scene, gx, gy, len, type) {
  const mat = mats[type] || mats.G;
  const w = len * bs;
  const geo = new THREE.BoxGeometry(w, bs, bs);
  if ('GBCP'.includes(type)) {
    const uvs = geo.attributes.uv;
    for (let i = 0; i < uvs.count; i++) uvs.setX(i, uvs.getX(i) * len);
  }
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(gx * bs + w / 2 - bs / 2, gy * bs, 0);
  mesh.castShadow = false;   // PERF: shadows disabled globally
  mesh.receiveShadow = false; // PERF: shadows disabled globally
  scene.add(mesh);
  if ('MNO'.includes(type)) mysteryBlocks.push({ mesh, baseY: gy * bs, hit: false, bounceTime: 0 });
  const plat = { x: mesh.position.x, y: mesh.position.y, width: w, height: bs, type, ref: 'MNO'.includes(type) ? mysteryBlocks[mysteryBlocks.length - 1] : null };
  platforms.push(plat);
  insertPlatformIntoGrid(plat); // PERF: Index into spatial hash
}

function block(s, gx, gy, t) { placeBlockRun(s, gx, gy, 1, t); }
function ground(s, gx, len) { placeBlockRun(s, gx, 0, len, 'G'); }

function pipe(scene, gx, h) {
  for (let i = 1; i <= h; i++) { block(scene, gx, i, 'C'); block(scene, gx + 1, i, 'C'); }
}

function stairRight(scene, gx, maxH, t) {
  t = t || 'B';
  for (let col = 0; col < maxH; col++)
    for (let row = 1; row <= col + 1; row++) block(scene, gx + col, row, t);
}

function gridCoin(scene, gx, gy) { placeCoin(scene, gx * bs, gy * bs); }

function coinTrail(scene, sx, gy, len) {
  for (let i = 0; i < len; i++) gridCoin(scene, sx + i, gy);
}

function coinArc(scene, sx, baseY, span, peakH) {
  const mid = span / 2;
  for (let i = 0; i <= span; i++) {
    const t = (i - mid) / mid;
    gridCoin(scene, sx + i, baseY + peakH * (1 - t * t));
  }
}

function coinColumn(scene, gx, sy, h) {
  for (let i = 0; i < h; i++) gridCoin(scene, gx, sy + i);
}

// ══════════════════════════════════════════════
//  BUILD LEVEL — Mario 1-1 inspired design
//
//  Grid: gx = column, gy = row (0 = ground).
//  Jump height ≈ 2.8 blocks, so ? blocks at gy=4
//  are hittable from ground.  Max gap ≈ 4 blocks.
// ══════════════════════════════════════════════
export function buildLevel(scene) {
  initMaterials();

  // ═══════════════════════════════════════════════
  //  SECTION 1 — Intro (gx 0-30)
  //  Gentle start, teaches basic movement
  // ═══════════════════════════════════════════════
  ground(scene, 0, 30);
  coinTrail(scene, 3, 1.5, 5);
  placeBlockRun(scene, 10, 4, 1, 'B');
  block(scene, 11, 4, 'M');
  placeBlockRun(scene, 12, 4, 2, 'B');
  block(scene, 14, 4, 'M');
  block(scene, 15, 4, 'B');
  gridCoin(scene, 11, 5.5); gridCoin(scene, 14, 5.5);
  coinArc(scene, 18, 1.5, 4, 2);
  block(scene, 25, 1, 'B'); block(scene, 26, 1, 'B');
  block(scene, 26, 2, 'B');
  gridCoin(scene, 25, 2.5); gridCoin(scene, 26, 3.5);

  // ═══════════════════════════════════════════════
  //  SECTION 2 — First Gap + Pipe (gx 30-60)
  // ═══════════════════════════════════════════════
  ground(scene, 30, 3);
  ground(scene, 36, 24);
  coinArc(scene, 31, 1.5, 4, 2.5);
  placeBlockRun(scene, 38, 4, 2, 'B');
  block(scene, 40, 4, 'N');
  placeBlockRun(scene, 41, 4, 3, 'B');
  block(scene, 44, 4, 'M');
  placeBlockRun(scene, 45, 4, 2, 'B');
  coinTrail(scene, 39, 5.5, 4);
  pipe(scene, 50, 2);
  coinColumn(scene, 50, 3.5, 2); coinColumn(scene, 51, 3.5, 2);
  placeBlockRun(scene, 55, 3, 4, 'P');
  coinTrail(scene, 55, 4.5, 4);

  // ═══════════════════════════════════════════════
  //  SECTION 3 — Multi-height (gx 60-95)
  // ═══════════════════════════════════════════════
  ground(scene, 60, 6);
  ground(scene, 69, 8);
  ground(scene, 80, 15);
  coinArc(scene, 64, 1.5, 4, 2.5);
  placeBlockRun(scene, 67, 3, 3, 'P');
  coinTrail(scene, 67, 4.5, 3);
  coinArc(scene, 76, 1.5, 4, 2.5);
  placeBlockRun(scene, 70, 4, 2, 'B');
  block(scene, 72, 4, 'O');
  placeBlockRun(scene, 73, 4, 2, 'B');
  block(scene, 75, 4, 'M');
  pipe(scene, 83, 3);
  placeBlockRun(scene, 87, 2, 3, 'B');
  placeBlockRun(scene, 87, 5, 5, 'C');
  coinTrail(scene, 87, 6.5, 5);
  block(scene, 89, 8, 'N');
  gridCoin(scene, 89, 9.5);

  // ═══════════════════════════════════════════════
  //  SECTION 4 — Pipe Valley (gx 95-130)
  // ═══════════════════════════════════════════════
  ground(scene, 95, 35);
  pipe(scene, 98, 2);
  pipe(scene, 104, 3);
  pipe(scene, 110, 4);
  pipe(scene, 116, 3);
  pipe(scene, 122, 2);
  coinArc(scene, 100, 1.5, 3, 2.5);
  coinArc(scene, 106, 1.5, 3, 3.5);
  coinArc(scene, 112, 1.5, 3, 3.5);
  coinArc(scene, 118, 1.5, 3, 2.5);
  placeBlockRun(scene, 101, 6, 2, 'B');
  block(scene, 103, 6, 'M');
  placeBlockRun(scene, 107, 6, 2, 'B');
  block(scene, 109, 6, 'M');
  placeBlockRun(scene, 113, 6, 2, 'B');

  // ═══════════════════════════════════════════════
  //  SECTION 5 — Platformer Heaven (gx 130-168)
  // ═══════════════════════════════════════════════
  ground(scene, 130, 8);
  ground(scene, 142, 8);
  ground(scene, 154, 14);
  placeBlockRun(scene, 138, 3, 3, 'P');
  placeBlockRun(scene, 150, 3, 3, 'C');
  coinArc(scene, 136, 1.5, 6, 3);
  coinArc(scene, 148, 1.5, 6, 3);
  placeBlockRun(scene, 133, 4, 2, 'B');
  block(scene, 135, 4, 'M');
  block(scene, 136, 4, 'N');
  placeBlockRun(scene, 137, 4, 2, 'B');
  placeBlockRun(scene, 144, 4, 2, 'B');
  block(scene, 146, 4, 'O');
  placeBlockRun(scene, 147, 4, 3, 'B');
  coinTrail(scene, 156, 1.5, 8);
  coinTrail(scene, 157, 2.5, 6);
  coinTrail(scene, 158, 3.5, 4);
  placeBlockRun(scene, 160, 1, 4, 'B');
  placeBlockRun(scene, 160, 2, 4, 'B');
  placeBlockRun(scene, 161, 3, 2, 'B');
  block(scene, 161, 4, 'M');
  gridCoin(scene, 161, 5.5);

  // ═══════════════════════════════════════════════
  //  SECTION 6 — Gauntlet Run (gx 168-195)
  //  Intense enemy-filled zone before the castle
  // ═══════════════════════════════════════════════
  ground(scene, 168, 27);
  pipe(scene, 171, 2);
  coinArc(scene, 173, 1.5, 4, 2.5);
  placeBlockRun(scene, 178, 4, 3, 'B');
  block(scene, 181, 4, 'M');
  placeBlockRun(scene, 182, 4, 2, 'B');
  coinTrail(scene, 176, 1.5, 3);
  // Danger zone bricks
  placeBlockRun(scene, 186, 4, 2, 'B');
  block(scene, 188, 4, 'N');
  placeBlockRun(scene, 189, 4, 2, 'B');
  coinTrail(scene, 186, 5.5, 5);

  // ═══════════════════════════════════════════════
  //  SECTION 7 — Grand Castle Finale (gx 195-240)
  //  A magnificent Peach's Castle destination
  // ═══════════════════════════════════════════════
  ground(scene, 195, 50);

  // ── Approach: Grand Staircase (gx 196-204) ──
  stairRight(scene, 196, 6, 'P');
  for (let i = 0; i < 6; i++) gridCoin(scene, 196 + i, i + 2.5);

  // ── Castle Gate Columns (gx 206-207 and 214-215) ──
  // Left tower
  for (let h = 1; h <= 8; h++) block(scene, 206, h, 'P');
  for (let h = 1; h <= 8; h++) block(scene, 207, h, 'P');
  // Right tower
  for (let h = 1; h <= 8; h++) block(scene, 214, h, 'P');
  for (let h = 1; h <= 8; h++) block(scene, 215, h, 'P');
  // Tower caps (crenellations)
  block(scene, 206, 9, 'B'); block(scene, 207, 9, 'B');
  block(scene, 214, 9, 'B'); block(scene, 215, 9, 'B');
  block(scene, 206, 10, 'B');
  block(scene, 215, 10, 'B');

  // ── Castle archway top ──
  placeBlockRun(scene, 208, 7, 6, 'P');
  placeBlockRun(scene, 209, 8, 4, 'B');
  // Arch decoration
  block(scene, 210, 9, 'M');
  block(scene, 211, 9, 'M');

  // ── Castle interior walls ──
  placeBlockRun(scene, 208, 1, 6, 'P');
  placeBlockRun(scene, 208, 2, 6, 'P');
  placeBlockRun(scene, 208, 3, 2, 'P');
  placeBlockRun(scene, 212, 3, 2, 'P');

  // Coins lining the castle entrance
  coinColumn(scene, 210, 2, 4);
  coinColumn(scene, 211, 2, 4);

  // ── Castle Back Tower (gx 218-226) ──
  // Main castle body
  placeBlockRun(scene, 218, 1, 8, 'P');
  placeBlockRun(scene, 218, 2, 8, 'P');
  placeBlockRun(scene, 218, 3, 8, 'P');
  placeBlockRun(scene, 218, 4, 8, 'P');
  placeBlockRun(scene, 218, 5, 8, 'P');
  // Battlements
  for (let i = 0; i < 8; i += 2) {
    block(scene, 218 + i, 6, 'B');
    block(scene, 218 + i, 7, 'B');
  }
  // Central tall tower
  for (let h = 6; h <= 12; h++) {
    block(scene, 221, h, 'P');
    block(scene, 222, h, 'P');
    block(scene, 223, h, 'P');
  }
  // Tower peak crenellations
  block(scene, 221, 13, 'B');
  block(scene, 223, 13, 'B');

  // ── Flag pole on castle tower ──
  for (let h = 13; h <= 16; h++) block(scene, 222, h, 'P');

  // ── Castle decorative ? blocks ──
  block(scene, 219, 6, 'M');
  block(scene, 225, 6, 'N');
  block(scene, 222, 7, 'O');

  // ── Treasure room coins (inside castle back) ──
  coinTrail(scene, 219, 3.5, 6);
  coinTrail(scene, 220, 4.5, 4);
  coinArc(scene, 219, 1.5, 5, 2);

  // ── Castle courtyard coins ──
  coinArc(scene, 228, 1.5, 5, 2.5);
  coinTrail(scene, 229, 1.5, 6);

  // ── Decorative side wings ──
  placeBlockRun(scene, 228, 1, 3, 'P');
  placeBlockRun(scene, 228, 2, 3, 'P');
  block(scene, 228, 3, 'B');
  block(scene, 230, 3, 'B');
  // Small watch towers
  for (let h = 1; h <= 5; h++) block(scene, 233, h, 'P');
  block(scene, 233, 6, 'B');
  for (let h = 1; h <= 5; h++) block(scene, 237, h, 'P');
  block(scene, 237, 6, 'B');

  // Final reward coins at end
  coinColumn(scene, 235, 1.5, 4);
  coinColumn(scene, 236, 1.5, 4);
  coinTrail(scene, 239, 1.5, 5);

  // ═══ Background decorations ═══
  addBackgroundDecorations(scene);

  // ═══════════════════════════════════════════════
  //  ENEMIES — NIGHTMARE DIFFICULTY
  //  Goombas + Spikes + Koopa Troopas + ParaGoombas + Bullet Bills
  //  Every section is a brutal gauntlet!
  // ═══════════════════════════════════════════════

  // ──────── SECTION 1: Intro (gx 0-30) ────────
  spawnGoomba(scene, 8, 1.05, 3);            // early goomba — welcome to danger
  spawnGoomba(scene, 16, 1.05, 4);           // patrolling near first bricks
  spawnSpike(scene, 22, 1.05);               // spike near step blocks
  spawnKoopa(scene, 24, 1.05, 3);            // fast turtle guarding section end

  // ──────── SECTION 2: First gap (gx 30-60) ────────
  spawnGoomba(scene, 38, 1.05, 3);           // patrols right after gap landing
  spawnKoopa(scene, 42, 1.05, 3);            // fast koopa — harder than goomba
  spawnSpike(scene, 48, 1.05);               // spike before pipe
  spawnParaGoomba(scene, 44, 4.5, 5);        // flying enemy swooping over heads!
  spawnSpike(scene, 53, 1.05);               // spike on bridge approach

  // ──────── SECTION 3: Multi-height (gx 60-95) ────────
  spawnGoomba(scene, 63, 1.05, 2);           // right before gap
  spawnSpike(scene, 70, 1.05);               // spike right after landing
  spawnKoopa(scene, 74, 1.05, 3);            // koopa in combo zone
  spawnParaGoomba(scene, 68, 5.0, 6);        // flying menace over multi-height area
  spawnGoomba(scene, 82, 1.05, 3);           // patrols near tall pipe
  spawnSpike(scene, 86, 1.05);               // spike near elevated bridge
  spawnBulletLauncher(scene, 92, 1.05);      // first bullet launcher — surprises player

  // ──────── SECTION 4: Pipe valley (gx 95-130) ────────
  spawnKoopa(scene, 100, 1.05, 2);           // koopa between pipe 1 & 2
  spawnSpike(scene, 103, 1.05);              // spike corridor between pipes
  spawnGoomba(scene, 108, 1.05, 2);          // goomba near tall pipe
  spawnParaGoomba(scene, 106, 6.0, 5);       // flying goomba swooping over pipes
  spawnSpike(scene, 114, 1.05);              // spike between biggest pipes
  spawnKoopa(scene, 120, 1.05, 3);           // fast koopa near last pipes
  spawnSpike(scene, 126, 1.05);              // spike after pipe valley exit
  spawnParaGoomba(scene, 118, 5.5, 6);       // another swooper over pipes

  // ──────── SECTION 5: Platformer heaven (gx 130-168) ────────
  spawnGoomba(scene, 134, 1.05, 3);          // patrols before gap
  spawnKoopa(scene, 137, 1.05, 2);           // koopa on platform edge — dangerous!
  spawnParaGoomba(scene, 140, 5.0, 8);       // wide-patrol flyer over gap
  spawnGoomba(scene, 145, 1.05, 3);          // right on landing platform
  spawnSpike(scene, 148, 1.05);              // spike before second gap
  spawnBulletLauncher(scene, 152, 1.05);     // bullet launcher in platformer zone
  spawnKoopa(scene, 156, 1.05, 3);           // koopa guards coin treasure
  spawnGoomba(scene, 164, 1.05, 3);          // patrols near castle structure

  // ──────── SECTION 6: Gauntlet run (gx 168-195) ────────
  spawnKoopa(scene, 173, 1.05, 2);           // koopa right off the bat — fast!
  spawnSpike(scene, 177, 1.05);              // spike before bricks
  spawnParaGoomba(scene, 175, 4.5, 5);       // flying enemy over gauntlet
  spawnGoomba(scene, 180, 1.05, 2);          // goomba in danger zone
  spawnBulletLauncher(scene, 183, 1.05);     // bullet launcher in gauntlet
  spawnSpike(scene, 184, 1.05);              // another spike
  spawnKoopa(scene, 188, 1.05, 2);           // koopa at end of gauntlet
  spawnParaGoomba(scene, 190, 5.0, 4);       // final swooper before castle

  // ──────── SECTION 7: Castle approach (gx 195-245) ────────
  spawnKoopa(scene, 198, 1.05, 3);           // koopa staircase guard
  spawnSpike(scene, 204, 1.05);              // spike at stair top
  spawnGoomba(scene, 209, 1.05, 2);          // castle gate guard
  spawnParaGoomba(scene, 212, 6.0, 4);       // flying guard over castle entrance
  spawnBulletLauncher(scene, 216, 1.05);     // bullet launcher at castle!
  spawnKoopa(scene, 230, 1.05, 4);           // courtyard koopa patrol
  spawnGoomba(scene, 233, 1.05, 2);          // watch tower guard
  spawnSpike(scene, 234, 1.05);              // spike near watch tower
  spawnParaGoomba(scene, 236, 5.0, 5);       // final flying enemy
  spawnKoopa(scene, 238, 1.05, 3);           // final koopa — last challenge!
}

// ══════════════════════════════════════════════
//  Decorative clouds & hills via Canvas API
// ══════════════════════════════════════════════
function addBackgroundDecorations(scene) {
  // Hill
  const hc = document.createElement('canvas'); hc.width = 256; hc.height = 128;
  const hx = hc.getContext('2d');
  const hg = hx.createLinearGradient(0, 0, 0, 128);
  hg.addColorStop(0, '#4a9e4a'); hg.addColorStop(1, '#2d6e2d');
  hx.fillStyle = hg; hx.beginPath(); hx.moveTo(0, 128);
  hx.quadraticCurveTo(128, -30, 256, 128); hx.fill();
  const hillTex = new THREE.CanvasTexture(hc);

  [15, 55, 100, 150, 200, 260, 330, 380].forEach((px, i) => {
    const sc = 3 + Math.sin(i * 1.7) * 1.5;
    const g = new THREE.PlaneGeometry(sc * 6, sc * 3);
    const m = new THREE.MeshBasicMaterial({ map: hillTex, transparent: true, opacity: 0.3, depthWrite: false });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(px, sc * 0.6, -5);
    scene.add(mesh);
  });

  // Cloud
  const cc = document.createElement('canvas'); cc.width = 128; cc.height = 64;
  const cx = cc.getContext('2d'); cx.clearRect(0, 0, 128, 64);
  [{ x: 35, y: 30, r: 22 }, { x: 64, y: 25, r: 28 }, { x: 90, y: 30, r: 20 }].forEach(b => {
    const gr = cx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    cx.fillStyle = gr; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, Math.PI * 2); cx.fill();
  });
  const cloudTex = new THREE.CanvasTexture(cc);

  [20, 70, 130, 190, 250, 320, 390].forEach((px, i) => {
    const w = 8 + Math.sin(i * 2.3) * 3;
    const g = new THREE.PlaneGeometry(w, w * 0.4);
    const m = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.7, depthWrite: false });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(px, 22 + Math.sin(i * 1.1) * 4, -8);
    scene.add(mesh);
  });
}

// ══════════════════════════════════════════════
//  Collision detection (unchanged logic)
// ══════════════════════════════════════════════
export function checkCollisions(nextX, nextY, pState) {
  const half = config.playerSize / 2;
  const pL = nextX - half, pR = nextX + half, pB = nextY - half, pT = nextY + half;
  let col = { hitX: false, hitY: false, groundY: null, ceilY: null, wallX: null };

  // PERF: Spatial hash lookup — only check nearby platforms instead of all 200+
  const nearby = getNearbyPlatforms(nextX, nextY, half + 1, half + 1);
  for (let i = 0; i < nearby.length; i++) {
    const p = nearby[i];
    const pl = p.x - p.width / 2, pr = p.x + p.width / 2, pb = p.y - p.height / 2, pt = p.y + p.height / 2;
    if (pR > pl && pL < pr && pT > pb && pB < pt) {
      const oL = pR - pl, oR = pr - pL, oT = pB - pt, oB = pb - pT;
      const minX = Math.min(oL, oR), minY = Math.min(Math.abs(oT), Math.abs(oB));
      if (minY < minX) {
        col.hitY = true;
        if (pState.velY < 0) col.groundY = pt;
        else if (pState.velY > 0) col.ceilY = pb;
      } else {
        col.hitX = true;
        col.wallX = pState.velX > 0 ? pl : pr;
      }
    }
  }
  return col;
}

// ══════════════════════════════════════════════
//  Mystery block animation & hit handling
// ══════════════════════════════════════════════
export function animateMysteryBlocks(elapsed, dt) {
  const timeScale = dt * 60;
  const t = elapsed * 5; // replaces Date.now() * 0.005 — same visual speed
  // PERF: for loop instead of forEach; scale pulse instead of emissive (MeshBasicMaterial has no emissive)
  for (let i = 0; i < mysteryBlocks.length; i++) {
    const mb = mysteryBlocks[i];
    if (mb.hit) {
      // DELTA-TIME: bounce speed scaled by timeScale (was fixed 0.2 per frame)
      if (mb.bounceTime < Math.PI) { mb.bounceTime += 0.2 * timeScale; mb.mesh.position.y = mb.baseY + Math.sin(mb.bounceTime) * 0.5; }
      else { mb.mesh.position.y = mb.baseY; }
    } else {
      // Gentle scale pulse to simulate glow (replaces emissive)
      const pulse = 1 + Math.abs(Math.sin(t + mb.mesh.position.x)) * 0.06;
      mb.mesh.scale.set(pulse, pulse, 1);
    }
  }
}

export function handleMysteryBlockHit(collisionY, playerX, scene) {
  const p = platforms.find(p =>
    Math.abs((p.y - p.height / 2) - collisionY) < 0.01 &&
    Math.abs(p.x - playerX) < config.playerSize / 2 + p.width / 2
  );
  if (p && 'MNO'.includes(p.type) && p.ref && !p.ref.hit) {
    p.ref.hit = true;
    score += 100;
    // Spawn a power-up from the block!
    if (scene) {
      spawnPowerup(scene, p.x, p.y + config.blockSize / 2, p.type);
    }
  }
}

export function getScore() { return score; }
export function setScore(s) { score = s; }
