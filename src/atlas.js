import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

// PERF: Helper to configure textures optimally for orthographic camera
function loadOptimized(path) {
  const tex = textureLoader.load(path);
  tex.generateMipmaps = false;      // PERF: Ortho camera = constant zoom, mipmaps waste VRAM
  tex.minFilter = THREE.LinearFilter; // PERF: No trilinear needed without mipmaps
  return tex;
}

export const groundTexture = loadOptimized('./assets/images/grass.png');
groundTexture.wrapS = THREE.RepeatWrapping;
groundTexture.wrapT = THREE.RepeatWrapping;

export const wood1Texture = loadOptimized('./assets/images/wood1.png');
wood1Texture.wrapS = THREE.RepeatWrapping;
wood1Texture.wrapT = THREE.RepeatWrapping;

export const wood2Texture = loadOptimized('./assets/images/wood2.png');
wood2Texture.wrapS = THREE.RepeatWrapping;
wood2Texture.wrapT = THREE.RepeatWrapping;

export const wood3Texture = loadOptimized('./assets/images/wood3.png');
wood3Texture.wrapS = THREE.RepeatWrapping;
wood3Texture.wrapT = THREE.RepeatWrapping;

export const mysteryGoldTexture = loadOptimized('./assets/images/mysteryGold.png');
export const mysteryNeonTexture = loadOptimized('./assets/images/mysteryNeon.png');
export const mysteryRuneTexture = loadOptimized('./assets/images/mysteryRune.png');

mysteryGoldTexture.magFilter = THREE.NearestFilter;
mysteryNeonTexture.magFilter = THREE.NearestFilter;
mysteryRuneTexture.magFilter = THREE.NearestFilter;
