import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/** Warm vertical gradient — replaces flat black void */
export function createStudioBackground() {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#dce8ee');
  grad.addColorStop(0.35, '#ebe6de');
  grad.addColorStop(0.72, '#e8dfd4');
  grad.addColorStop(1, '#ddd2c4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Procedural oak floor maps — no external assets */
export function createWoodFloorTextures() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c9a87c';
  ctx.fillRect(0, 0, size, size);

  const plankH = size / 14;
  for (let row = 0; row < 14; row++) {
    const y = row * plankH;
    const offset = (row % 2) * (size / 28);
    const tone = row % 2 === 0 ? '#b89568' : '#d4b48a';
    ctx.fillStyle = tone;
    ctx.fillRect(0, y, size, plankH - 2);
    ctx.strokeStyle = 'rgba(90, 60, 35, 0.18)';
    ctx.lineWidth = 1;
    for (let x = offset; x < size; x += size / 5) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + plankH);
      ctx.stroke();
    }
    const grain = ctx.createLinearGradient(0, y, size, y + plankH);
    grain.addColorStop(0, 'rgba(255, 240, 210, 0.06)');
    grain.addColorStop(0.5, 'rgba(120, 80, 45, 0.04)');
    grain.addColorStop(1, 'rgba(255, 245, 220, 0.05)');
    ctx.fillStyle = grain;
    ctx.fillRect(0, y, size, plankH);
  }

  const image = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 10;
    image.data[i] = Math.min(255, Math.max(0, image.data[i] + n));
    image.data[i + 1] = Math.min(255, Math.max(0, image.data[i + 1] + n * 0.9));
    image.data[i + 2] = Math.min(255, Math.max(0, image.data[i + 2] + n * 0.7));
  }
  ctx.putImageData(image, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 5);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rctx = roughCanvas.getContext('2d');
  rctx.fillStyle = '#888';
  rctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6000; i++) {
    const g = 140 + Math.random() * 80;
    rctx.fillStyle = `rgb(${g},${g},${g})`;
    rctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 12);
  }
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(5, 5);

  return { map, roughnessMap };
}

export function buildStudioRoom(floorTextures) {
  const room = new THREE.Group();
  room.name = 'luxuryStudioRoom';

  const floorMat = new THREE.MeshPhysicalMaterial({
    map: floorTextures.map,
    roughnessMap: floorTextures.roughnessMap,
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.85,
    reflectivity: 0.35
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  room.add(floor);

  const wallMat = new THREE.MeshPhysicalMaterial({
    color: 0xeae4dc,
    roughness: 0.92,
    metalness: 0,
    envMapIntensity: 0.28
  });
  const wallH = 4.2;
  const wallW = 14;
  const half = wallW / 2;

  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(wallW, wallH), wallMat);
  backWall.position.set(0, wallH / 2, -half);
  backWall.receiveShadow = true;
  room.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(wallW, wallH), wallMat.clone());
  leftWall.position.set(-half, wallH / 2, 0);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.receiveShadow = true;
  room.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(wallW, wallH), wallMat.clone());
  rightWall.position.set(half, wallH / 2, 0);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.receiveShadow = true;
  room.add(rightWall);

  const ceilingMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf8f5,
    roughness: 0.95,
    metalness: 0,
    side: THREE.BackSide
  });
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(wallW, wallW), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = wallH;
  ceiling.receiveShadow = true;
  room.add(ceiling);

  const baseboardMat = new THREE.MeshStandardMaterial({ color: 0xe8ddd0, roughness: 0.7 });
  const baseGeo = new THREE.BoxGeometry(wallW, 0.12, 0.06);
  const baseBack = new THREE.Mesh(baseGeo, baseboardMat);
  baseBack.position.set(0, 0.06, -half + 0.03);
  room.add(baseBack);

  const windowGlowMat = new THREE.MeshBasicMaterial({
    color: 0xfff6e8,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide
  });
  for (let z = -4; z <= 4; z += 4) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 2.8), windowGlowMat.clone());
    pane.position.set(half - 0.04, 1.85, z);
    pane.rotation.y = -Math.PI / 2;
    room.add(pane);
  }

  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd4c4b0, roughness: 0.5, metalness: 0.08 });
  for (let z = -5; z <= 5; z += 2.5) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 0.08), frameMat);
    mullion.position.set(half - 0.06, 1.6, z);
    mullion.castShadow = true;
    room.add(mullion);
  }

  return room;
}

export function createElegantGrid() {
  const grid = new THREE.GridHelper(14, 28, 0xb8c9c4, 0xe2ebe8);
  grid.position.y = 0.008;
  grid.material.transparent = true;
  grid.material.opacity = 0.28;
  return grid;
}

export function setupStudioLighting(scene) {
  RectAreaLightUniformsLib.init();

  const studioLights = {};

  studioLights.hemi = new THREE.HemisphereLight(0xe8f2f8, 0xe8ddd0, 0.42);
  scene.add(studioLights.hemi);

  studioLights.ambient = new THREE.AmbientLight(0xfff9f2, 0.42);
  studioLights.ambient.userData.studioRole = 'ambient';
  scene.add(studioLights.ambient);

  studioLights.key = new THREE.DirectionalLight(0xfff3e0, 1.75);
  studioLights.key.userData.studioRole = 'key';
  studioLights.key.position.set(6, 11, 5);
  studioLights.key.castShadow = true;
  studioLights.key.shadow.mapSize.set(2048, 2048);
  studioLights.key.shadow.camera.near = 0.5;
  studioLights.key.shadow.camera.far = 28;
  const s = 9;
  studioLights.key.shadow.camera.left = -s;
  studioLights.key.shadow.camera.right = s;
  studioLights.key.shadow.camera.top = s;
  studioLights.key.shadow.camera.bottom = -s;
  studioLights.key.shadow.bias = -0.0002;
  studioLights.key.shadow.normalBias = 0.02;
  studioLights.key.shadow.radius = 6;
  scene.add(studioLights.key);

  studioLights.fill = new THREE.DirectionalLight(0xdce8f5, 0.65);
  studioLights.fill.position.set(-5, 6, -3);
  scene.add(studioLights.fill);

  studioLights.skylight = new THREE.RectAreaLight(0xf0f6ff, 2.0, 10, 10);
  studioLights.skylight.position.set(0, 4.15, 0);
  studioLights.skylight.rotation.x = -Math.PI / 2;
  scene.add(studioLights.skylight);

  studioLights.window = new THREE.RectAreaLight(0xfff4e6, 3.8, 2.2, 9);
  studioLights.window.position.set(6.92, 2.2, 0);
  studioLights.window.lookAt(0, 2, 0);
  scene.add(studioLights.window);

  return studioLights;
}

export function setupHDREnvironment(renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromScene(new RoomEnvironment(), 0.12).texture;
  scene.environment = env;
  scene.environmentIntensity = 1.1;
  return { pmrem, env };
}

export function createPostPipeline(renderer, scene, camera, width, height) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const ssao = new SSAOPass(scene, camera, width, height);
  ssao.kernelRadius = 10;
  ssao.minDistance = 0.006;
  ssao.maxDistance = 0.1;
  ssao.output = SSAOPass.OUTPUT.Default;
  composer.addPass(ssao);

  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.18, 0.35, 0.88);
  composer.addPass(bloom);

  composer.addPass(new OutputPass());

  return { composer, ssao, bloom };
}

export function configureRenderer(renderer) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}

const SELECTION_AURA = 'selectionAura';
const SELECTION_EDGES = 'selectionEdges';
const SELECTION_LIGHT = 'selectionLight';

export function clearSelectionVisual(mesh) {
  [SELECTION_AURA, SELECTION_EDGES, SELECTION_LIGHT].forEach((name) => {
    const obj = mesh.getObjectByName(name);
    if (obj) mesh.remove(obj);
  });
  const box = mesh.getObjectByName('selectionOutline');
  if (box) mesh.remove(box);
}

export function applySelectionVisual(mesh, selected, collision) {
  clearSelectionVisual(mesh);
  if (!selected) return;

  const accent = collision ? 0xe57373 : 0xc9a86c;
  const edgeColor = collision ? 0xe53935 : 0x0d9488;

  mesh.updateMatrixWorld(true);
  const box3 = new THREE.Box3().setFromObject(mesh);
  const size = box3.getSize(new THREE.Vector3());
  const center = new THREE.Vector3();
  box3.getCenter(center);
  mesh.worldToLocal(center);

  const pad = 1.1;
  const auraGeo = new THREE.BoxGeometry(
    Math.max(size.x * pad, 0.35),
    Math.max(size.y * pad, 0.35),
    Math.max(size.z * pad, 0.35)
  );
  const auraMat = new THREE.MeshBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.BackSide
  });
  const aura = new THREE.Mesh(auraGeo, auraMat);
  aura.name = SELECTION_AURA;
  aura.position.copy(center);
  mesh.add(aura);

  const edges = new THREE.EdgesGeometry(auraGeo);
  const lineMat = new THREE.LineBasicMaterial({
    color: edgeColor,
    transparent: true,
    opacity: 0.85
  });
  const line = new THREE.LineSegments(edges, lineMat);
  line.name = SELECTION_EDGES;
  line.position.copy(center);
  mesh.add(line);

  const glow = new THREE.PointLight(accent, 0.35, 6);
  glow.name = SELECTION_LIGHT;
  glow.position.set(center.x, center.y + size.y * 0.5 + 0.3, center.z);
  mesh.add(glow);
}

export function pulseSelectionVisuals(objectsGroup, time) {
  if (!objectsGroup) return;
  const pulse = 0.5 + Math.sin(time * 2.2) * 0.5;
  objectsGroup.traverse((child) => {
    if (child.name === SELECTION_AURA && child.material) {
      child.material.opacity = 0.1 + pulse * 0.1;
    }
    if (child.name === SELECTION_EDGES && child.material) {
      child.material.opacity = 0.55 + pulse * 0.35;
    }
    if (child.name === SELECTION_LIGHT && child.isPointLight) {
      child.intensity = 0.22 + pulse * 0.2;
    }
  });
}
