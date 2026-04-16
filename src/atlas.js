import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

// Helper to configure textures with proper filtering to prevent shimmer
function loadOptimized(path) {
  const tex = textureLoader.load(path);
  // Mipmaps + trilinear filtering eliminates shimmer on repeating textures
  // during sub-pixel camera movement. VRAM cost is negligible for small textures.
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter; // trilinear — smooth at all distances
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4; // sharper at oblique viewing angles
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

