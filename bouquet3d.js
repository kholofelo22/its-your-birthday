import * as THREE from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';

const TAU = Math.PI * 2;
const REDS = [0x8d0825, 0xa30b2d, 0x76051e, 0xb41439, 0x920b27];
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x180914);
scene.fog = new THREE.FogExp2(0x180914, 0.038);
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
camera.position.set(0, 1.45, 11.8);
const clock = new THREE.Clock();
let renderer = null;
let controls = null;
let raf = 0;
let mountedContainer = null;
let resizeObserver = null;
let bouquet = null;
let petals = [];
let stars = null;
let bloomStart = 0;
let lastTime = 0;

scene.add(new THREE.AmbientLight(0xffd4d0, 1.05));
const keyLight = new THREE.DirectionalLight(0xffe1cf, 2.7);
keyLight.position.set(-4, 7, 8);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0xff5579, 2.1);
rimLight.position.set(5, 5, -4);
scene.add(rimLight);
const pointLight = new THREE.PointLight(0xff2856, 17, 18, 2);
pointLight.position.set(1.2, 2.6, 5);
scene.add(pointLight);

const petalGeometry = makePetalGeometry();
const petalMaterials = REDS.map((color, i) => new THREE.MeshStandardMaterial({
  color, roughness: 0.47 + (i % 3) * 0.045, metalness: 0.015,
  side: THREE.DoubleSide, flatShading: false
}));
const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x235438, roughness: 0.7, side: THREE.DoubleSide });
const leafLightMaterial = new THREE.MeshStandardMaterial({ color: 0x356a42, roughness: 0.68, side: THREE.DoubleSide });
const stemMaterial = new THREE.MeshStandardMaterial({ color: 0x285538, roughness: 0.75 });
const paperMaterial = new THREE.MeshStandardMaterial({ color: 0xf0a4ba, roughness: 0.79, side: THREE.DoubleSide });
const paperEdgeMaterial = new THREE.MeshStandardMaterial({ color: 0xffc1d1, roughness: 0.74 });
const goldMaterial = new THREE.MeshStandardMaterial({ color: 0xd7a649, metalness: 0.72, roughness: 0.27 });
const babysBreathMaterial = new THREE.MeshStandardMaterial({ color: 0xfff3eb, roughness: 0.58 });
const babysBreathCoreMaterial = new THREE.MeshStandardMaterial({ color: 0xe9c66b, roughness: 0.52 });
const sphereGeo = new THREE.SphereGeometry(1, 8, 6);
const leafGeo = makeLeafGeometry();

function makePetalGeometry() {
  const positions = [], uvs = [], indices = [];
  const rows = 10, cols = 8;
  for (let i = 0; i <= rows; i++) {
    const v = i / rows;
    const width = (0.035 + 0.40 * Math.pow(Math.sin(Math.PI * v), 0.72)) * (0.87 + 0.13 * v);
    for (let j = 0; j <= cols; j++) {
      const u = j / cols * 2 - 1;
      positions.push(u * width, v * 0.83, 0.11 * Math.sin(Math.PI * v) * (1 - u * u) + 0.055 * v * v);
      uvs.push(j / cols, v);
    }
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const a = i * (cols + 1) + j, b = a + cols + 1;
    indices.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeLeafGeometry() {
  const positions = [], indices = [];
  const rows = 12, cols = 6;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, w = 0.31 * Math.pow(Math.sin(Math.PI * t), 0.82);
    for (let j = 0; j <= cols; j++) {
      const s = j / cols * 2 - 1;
      positions.push(s * w, t * 1.05, 0.08 * Math.sin(Math.PI * t) * (1 - s * s));
    }
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const a = i * (cols + 1) + j, b = a + cols + 1;
    indices.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices); g.computeVertexNormals();
  return g;
}

function addStem(group, start, end, radius = 0.042) {
  const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.68, radius, direction.length(), 6), stemMaterial);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  group.add(mesh);
  return mesh;
}

function addLeaf(group, position, angle, scale = 1, light = false) {
  const mesh = new THREE.Mesh(leafGeo, light ? leafLightMaterial : leafMaterial);
  mesh.position.set(...position);
  mesh.rotation.set(-0.18, angle * 0.22, angle);
  mesh.scale.setScalar(scale);
  group.add(mesh);
  return mesh;
}

function createRose(group, x, y, z, size, index) {
  const flower = new THREE.Group();
  flower.position.set(x, y, z);
  group.add(flower);
  const stemEndY = y - 0.25;
  addStem(group, [x, -2.02, z - 0.04], [x * 0.76, stemEndY, z - 0.04], 0.045);
  for (let leafIndex = 0; leafIndex < 2; leafIndex++) {
    const side = leafIndex === 0 ? -1 : 1;
    const ly = y - 0.48 - leafIndex * 0.42;
    addLeaf(group, [x * 0.86 + side * 0.05, ly, z + 0.03], side * (0.85 + index * 0.08), 0.72 + (index % 3) * 0.09, leafIndex === 1);
  }
  const layers = [
    { count: 9, radius: 0.42, scale: 0.93, angle: 0.15, tilt: 0.50 },
    { count: 8, radius: 0.27, scale: 0.76, angle: 0.38, tilt: 0.28 },
    { count: 6, radius: 0.12, scale: 0.58, angle: 0.69, tilt: 0.08 },
    { count: 4, radius: 0.045, scale: 0.42, angle: 0.20, tilt: -0.1 }
  ];
  layers.forEach((layer, layerIndex) => {
    for (let i = 0; i < layer.count; i++) {
      const angle = TAU * i / layer.count + layer.angle + index * 0.41 + layerIndex * 0.21;
      const petal = new THREE.Mesh(petalGeometry, petalMaterials[(index * 2 + i + layerIndex) % petalMaterials.length]);
      petal.position.set(Math.cos(angle) * layer.radius * size, Math.sin(angle) * layer.radius * size, layerIndex * 0.045 * size);
      petal.rotation.z = angle - Math.PI / 2;
      petal.rotation.x = -0.05 - layer.tilt;
      petal.scale.set(size * layer.scale, size * layer.scale, size * layer.scale);
      petal.userData.bloom = { baseScale: size * layer.scale, from: 0.76 + layerIndex * 0.035, to: 1, delay: index * 0.075 + layerIndex * 0.105, phase: index * 0.7 + i * 0.31 };
      petal.scale.multiplyScalar(petal.userData.bloom.from);
      flower.add(petal);
    }
  });
  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.115 * size, 12, 8), petalMaterials[index % petalMaterials.length]);
  heart.position.z = 0.06 * size;
  heart.scale.set(1, 0.68, 0.52);
  flower.add(heart);
  return flower;
}

function createBouquet() {
  const root = new THREE.Group();
  const positions = [
    [-1.72, 0.92, 0.02], [-0.86, 1.55, 0.22], [0.05, 1.7, -0.05], [0.98, 1.45, 0.17], [1.75, 0.82, -0.02],
    [-1.27, 0.15, 0.18], [-0.40, 0.49, 0.43], [0.56, 0.44, 0.32], [1.32, 0.08, 0.14]
  ];
  positions.forEach(([x, y, z], i) => createRose(root, x, y, z, i % 3 === 0 ? 0.86 : 0.78, i));

  // Airy sprays of tiny baby's-breath, tucked between the rose heads.
  for (let branch = 0; branch < 8; branch++) {
    const angle = branch * TAU / 8 + 0.24;
    const base = new THREE.Vector3(Math.cos(angle) * 0.62, 0.05 + (branch % 3) * 0.1, 0.72);
    const tip = base.clone().add(new THREE.Vector3(Math.cos(angle) * 0.72, 1.65 + (branch % 2) * 0.34, 0));
    addStem(root, base.toArray(), tip.toArray(), 0.015);
    for (let f = 0; f < 4; f++) {
      const t = 0.45 + f * 0.145;
      const center = base.clone().lerp(tip, t);
      center.x += Math.sin(f * 4 + branch) * 0.13;
      for (let b = 0; b < 5; b++) {
        const a = b * TAU / 5;
        const blossom = new THREE.Mesh(sphereGeo, babysBreathMaterial);
        blossom.position.set(center.x + Math.cos(a) * 0.09, center.y + Math.sin(a) * 0.09, center.z + 0.04);
        blossom.scale.setScalar(0.055);
        root.add(blossom);
      }
      const centerDot = new THREE.Mesh(sphereGeo, babysBreathCoreMaterial);
      centerDot.position.copy(center).add(new THREE.Vector3(0, 0, 0.065));
      centerDot.scale.setScalar(0.032);
      root.add(centerDot);
    }
  }

  // Soft folded-paper cone, open at top and gathered near the tie.
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 1.37, 2.35, 48, 1, true), paperMaterial);
  cone.position.set(0, -1.37, 0.06);
  cone.rotation.x = -0.015;
  root.add(cone);
  const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.035, 7, 48), paperEdgeMaterial);
  topRim.position.set(0, -0.195, 0.06);
  topRim.rotation.x = Math.PI / 2;
  root.add(topRim);
  const bottomGather = new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 10), paperMaterial);
  bottomGather.position.set(0, -2.48, 0.07);
  bottomGather.scale.set(1.3, 0.36, 0.8);
  root.add(bottomGather);
  // Gold band and two ribbon tails.
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.055, 8, 48), goldMaterial);
  band.position.set(0, -1.82, 0.1);
  band.rotation.x = Math.PI / 2;
  root.add(band);
  const bow = new THREE.Group();
  bow.position.set(0, -1.79, 1.22);
  root.add(bow);
  for (const sign of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.047, 8, 20, Math.PI * 1.75), goldMaterial);
    loop.position.x = sign * 0.2;
    loop.rotation.z = sign * 0.5;
    bow.add(loop);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.67, 0.035), goldMaterial);
    tail.position.set(sign * 0.17, -0.42, 0);
    tail.rotation.z = sign * 0.28;
    bow.add(tail);
  }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), goldMaterial);
  bow.add(knot);
  return root;
}

function createStarfield() {
  const count = 310, positions = new Float32Array(count * 3), sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 17;
    positions[i * 3 + 2] = -5 - Math.random() * 12;
    sizes[i] = 0.35 + Math.random() * 1.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.PointsMaterial({ color: 0xffb7c9, size: 0.035, transparent: true, opacity: 0.73, sizeAttenuation: true, depthWrite: false });
  return new THREE.Points(geometry, material);
}

function initRenderer() {
  if (renderer) return true;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.className = 'bouquet3d-canvas';
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;';
    scene.add(createBouquet());
    bouquet = scene.children[scene.children.length - 1];
    stars = createStarfield();
    scene.add(stars);
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableRotate = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.48;
    controls.minPolarAngle = 1.18;
    controls.maxPolarAngle = 1.78;
    controls.minAzimuthAngle = -0.95;
    controls.maxAzimuthAngle = 0.95;
    controls.target.set(0, 0.03, 0);
    controls.update();
    return true;
  } catch (error) {
    if (renderer) {
      renderer.dispose();
      renderer = null;
    }
    console.warn('Bouquet3D initialization failed:', error);
    return false;
  }
}

function fit() {
  if (!renderer || !mountedContainer) return;
  const bounds = mountedContainer.getBoundingClientRect();
  const width = Math.max(1, bounds.width || mountedContainer.clientWidth || 1);
  const height = Math.max(1, bounds.height || mountedContainer.clientHeight || 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', fit, { passive: true });

function addFallingPetal(now) {
  if (petals.length >= 14) return;
  const mesh = new THREE.Mesh(petalGeometry, petalMaterials[Math.floor(Math.random() * petalMaterials.length)].clone());
  mesh.position.set((Math.random() - 0.5) * 3.4, 2.2 + Math.random() * 0.7, 0.7 + Math.random() * 0.9);
  mesh.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * TAU);
  mesh.scale.setScalar(0.32 + Math.random() * 0.25);
  mesh.userData.fall = { start: now, duration: 4.8 + Math.random() * 1.8, drift: (Math.random() - 0.5) * 0.55, spin: (Math.random() - 0.5) * 2.5 };
  scene.add(mesh);
  petals.push(mesh);
}

function animate(now) {
  raf = requestAnimationFrame(animate);
  if (!renderer || !mountedContainer || !renderer.domElement.isConnected) return;
  const delta = Math.min(clock.getDelta(), 0.05);
  if (controls) controls.update();
  const elapsed = now * 0.001;
  const audio = Math.max(0, Math.min(1, Number(window.audioLevel) || 0));
  const bass = Math.max(0, Math.min(1, Number(window.bass) || 0));
  pointLight.intensity = 16 + audio * 5;
  if (bouquet) {
    bouquet.rotation.y = Math.sin(elapsed * 0.42) * 0.025;
    bouquet.scale.setScalar(1 + bass * 0.012 + audio * 0.006);
    bouquet.traverse(object => {
      const b = object.userData && object.userData.bloom;
      if (!b) return;
      const progress = Math.max(0, Math.min(1, (elapsed - bloomStart - b.delay) / 1.2));
      const eased = progress * progress * (3 - 2 * progress);
      const scale = b.from + (b.to - b.from) * eased;
      const pulse = 1 + Math.sin(elapsed * 2.2 + b.phase) * 0.008 + bass * 0.008;
      object.scale.setScalar(b.baseScale * scale * pulse);
    });
  }
  if (stars) stars.material.opacity = 0.62 + Math.sin(elapsed * 0.75) * 0.08 + audio * 0.12;
  if (now - lastTime > 9200) {
    addFallingPetal(now);
    lastTime = now;
  }
  for (let i = petals.length - 1; i >= 0; i--) {
    const petal = petals[i], fall = petal.userData.fall;
    const t = (now - fall.start) / (fall.duration * 1000);
    if (t >= 1) {
      scene.remove(petal);
      petal.material.dispose();
      petals.splice(i, 1);
      continue;
    }
    petal.position.y = 2.35 - t * 4.65;
    petal.position.x += fall.drift * delta;
    petal.rotation.x += delta * fall.spin;
    petal.rotation.z += delta * (0.8 + fall.spin);
    petal.material.transparent = true;
    petal.material.opacity = t < 0.78 ? 0.88 : Math.max(0, 0.88 * (1 - (t - 0.78) / 0.22));
  }
  renderer.render(scene, camera);
}

function mount(container, svgFallback) {
  if (!container || !container.appendChild) return false;
  if (!initRenderer()) return false;
  if (mountedContainer && mountedContainer !== container) {
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    if (resizeObserver) resizeObserver.disconnect();
  }
  mountedContainer = container;
  if (renderer.domElement.parentNode !== container) container.appendChild(renderer.domElement);
  if (resizeObserver) resizeObserver.disconnect();
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(fit);
    resizeObserver.observe(container);
  }
  fit();
  bloomStart = performance.now() * 0.001;
  lastTime = performance.now() - 5000;
  if (!raf) raf = requestAnimationFrame(animate);
  if (svgFallback) svgFallback.style.display = 'none';
  return true;
}

window.Bouquet3D = { mount };
document.dispatchEvent(new Event('bouquet3dready'));
