import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

export const groundTexture = textureLoader.load('./assets/images/grass.png');
groundTexture.wrapS = THREE.RepeatWrapping;
groundTexture.wrapT = THREE.RepeatWrapping;
export const wood1Texture = textureLoader.load('./assets/images/wood1.png');
wood1Texture.wrapS = THREE.RepeatWrapping;
wood1Texture.wrapT = THREE.RepeatWrapping;

export const wood2Texture = textureLoader.load('./assets/images/wood2.png');
wood2Texture.wrapS = THREE.RepeatWrapping;
wood2Texture.wrapT = THREE.RepeatWrapping;

export const wood3Texture = textureLoader.load('./assets/images/wood3.png');
wood3Texture.wrapS = THREE.RepeatWrapping;
wood3Texture.wrapT = THREE.RepeatWrapping;

export const mysteryGoldTexture = textureLoader.load('./assets/images/mysteryGold.png');
export const mysteryNeonTexture = textureLoader.load('./assets/images/mysteryNeon.png');
export const mysteryRuneTexture = textureLoader.load('./assets/images/mysteryRune.png');

mysteryGoldTexture.magFilter = THREE.NearestFilter;
mysteryNeonTexture.magFilter = THREE.NearestFilter;
mysteryRuneTexture.magFilter = THREE.NearestFilter;
