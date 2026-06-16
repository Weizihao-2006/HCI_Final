import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("#scene");
const panel = document.querySelector(".info-panel");
const titleEl = document.querySelector("#artifactTitle");
const eraEl = document.querySelector("#artifactEra");
const bodyEl = document.querySelector("#artifactBody");
const interactionEl = document.querySelector("#artifactInteraction");
const focusEl = document.querySelector("#artifactFocus");
const closePanel = document.querySelector("#closePanel");
const audioToggle = document.querySelector("#audioToggle");
const textureLoader = new THREE.TextureLoader();

function loadTexture(url) {
  const texture = textureLoader.load(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const realTextures = {
  qingming: loadTexture(new URL("../assets/real/qingming-section.jpg", import.meta.url).href),
  qianshan: loadTexture(new URL("../assets/real/qianshan-section.jpg", import.meta.url).href),
  vase: loadTexture(new URL("../assets/real/qianlong-vase.jpg", import.meta.url).href),
  goldCup: loadTexture(new URL("../assets/real/gold-cup.jpg", import.meta.url).href),
};

const artifacts = {
  qingming: {
    title: "Along the River During the Qingming Festival",
    era: "Northern Song dynasty, Zhang Zeduan, handscroll",
    body:
      "This exhibit visualizes one of China's best-known handscroll paintings. The original work depicts urban life around Bianjing through a continuous horizontal composition, so the gallery presents it as a long illuminated scroll rather than a conventional framed image.",
    interaction: "The scroll is readable from right to left; close camera focus supports careful visual inspection.",
    focus: "Spatial reading of long-format cultural artifacts and reducing overload through progressive detail.",
    camera: new THREE.Vector3(-7.4, 3.2, 4.4),
    target: new THREE.Vector3(-6.6, 1.65, -1.7),
  },
  rivers: {
    title: "A Thousand Li of Rivers and Mountains",
    era: "Northern Song dynasty, Wang Ximeng, blue-green landscape",
    body:
      "Wang Ximeng's surviving masterpiece is known for its blue-green mineral palette and monumental landscape rhythm. The digital version abstracts the scroll into layered mountains, water, bridges, and mist so visitors can experience its depth in a 3D room.",
    interaction: "Animated shimmer and parallax-like texture layers help users notice the painting's long horizontal structure.",
    focus: "Using motion and depth cues to make traditional painting formats approachable in a virtual museum.",
    camera: new THREE.Vector3(7.3, 3.2, 4.4),
    target: new THREE.Vector3(6.4, 1.7, -1.7),
  },
  vase: {
    title: "Qianlong Multi-Glaze Vase",
    era: "Qing dynasty, Qianlong period, imperial porcelain",
    body:
      "Inspired by the Palace Museum's celebrated multi-glaze vase, often nicknamed a 'mother of porcelain', this 3D model uses stacked bands, changing glaze colors, and reflective highlights to communicate technical virtuosity.",
    interaction: "The object rotates gently in its glass case; clicking it freezes the visitor's attention on form and surface.",
    focus: "Close-up object learning with material cues, highlight rings, and concise contextual text.",
    camera: new THREE.Vector3(-2.6, 2.6, 6.9),
    target: new THREE.Vector3(-2.2, 1.35, 0.7),
  },
  cup: {
    title: "Gold Cup of Eternal Stability",
    era: "Qing dynasty, Qianlong reign, ceremonial vessel",
    body:
      "The Gold Cup of Eternal Stability was associated with imperial New Year ceremonies. This rendered version emphasizes the gold body, jewel-like inlays, tripod stance, and ceremonial display lighting.",
    interaction: "The camera moves to a low frontal angle to make the ceremonial object feel monumental.",
    focus: "Turning a small object into a memorable exhibit through scale, lighting, and guided focus.",
    camera: new THREE.Vector3(2.8, 2.3, 6.8),
    target: new THREE.Vector3(2.2, 1.25, 0.7),
  },
  bronze: {
    title: "Ritual Bronze Vessel",
    era: "Ancient Chinese bronzeware tradition",
    body:
      "The Palace Museum holds a major collection of bronze wares. This exhibit represents ritual vessel design with a dark patina, animal-mask-inspired relief geometry, handles, and a heavy raised plinth.",
    interaction: "Side lighting reveals relief texture and silhouette while the selection marker confirms interactivity.",
    focus: "Material recognition and affordance design for dense historical objects.",
    camera: new THREE.Vector3(0, 2.7, -6.6),
    target: new THREE.Vector3(0, 1.25, -1.9),
  },
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x100d0a);
scene.fog = new THREE.Fog(0x100d0a, 9, 25);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 3.2, 9);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 4;
controls.maxDistance = 15;
controls.maxPolarAngle = Math.PI * 0.48;
controls.target.set(0, 1.2, 0);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clickable = [];
const clock = new THREE.Clock();
let selectedId = null;
let cameraGoal = null;
let targetGoal = null;
let audioContext = null;
let audioNodes = null;

const gold = new THREE.MeshStandardMaterial({
  color: 0xd8a94c,
  metalness: 0.75,
  roughness: 0.24,
});
const red = new THREE.MeshStandardMaterial({
  color: 0x8c271d,
  roughness: 0.42,
  metalness: 0.05,
});
const darkWood = new THREE.MeshStandardMaterial({
  color: 0x3a2117,
  roughness: 0.55,
});
const stone = new THREE.MeshStandardMaterial({
  color: 0x403936,
  roughness: 0.82,
});
const glass = new THREE.MeshPhysicalMaterial({
  color: 0xe8f3ff,
  metalness: 0,
  roughness: 0.02,
  transmission: 0.52,
  transparent: true,
  opacity: 0.24,
  thickness: 0.35,
});

initLights();
createMuseum();
createArtifacts();
showArtifact("qingming", false);
animate();

function initLights() {
  const ambient = new THREE.HemisphereLight(0xf6e6c9, 0x21120c, 1.8);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffe3ad, 2.7);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 22;
  key.shadow.camera.left = -12;
  key.shadow.camera.right = 12;
  key.shadow.camera.top = 12;
  key.shadow.camera.bottom = -12;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x7fb6ff, 0.85);
  fill.position.set(6, 4, -5);
  scene.add(fill);

  [
    [-6.5, 4.3, -2.1],
    [6.5, 4.3, -2.1],
    [-2.2, 4.3, 1.1],
    [2.2, 4.3, 1.1],
    [0, 4.3, -3.8],
  ].forEach((pos) => {
    const lamp = new THREE.SpotLight(0xffd79a, 8.2, 9, Math.PI * 0.18, 0.55, 1.4);
    lamp.position.set(...pos);
    lamp.target.position.set(pos[0] * 0.82, 0.95, pos[2] - 0.4);
    lamp.castShadow = true;
    scene.add(lamp, lamp.target);
  });
}

function createMuseum() {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 16),
    new THREE.MeshStandardMaterial({
      color: 0x29231f,
      roughness: 0.72,
      metalness: 0.03,
      map: makeFloorTexture(),
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 16),
    new THREE.MeshStandardMaterial({ color: 0x171310, roughness: 0.6 }),
  );
  ceiling.position.y = 4.9;
  ceiling.rotation.x = Math.PI / 2;
  scene.add(ceiling);

  makeWall(0, 2.45, -6.1, 17, 4.9, 0.28);
  makeWall(-8.35, 2.45, 0, 0.28, 4.9, 12.2);
  makeWall(8.35, 2.45, 0, 0.28, 4.9, 12.2);

  const gate = new THREE.Group();
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.38, 0.34), red);
  lintel.position.set(0, 3.7, 5.8);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.4, 0.36), red);
  left.position.set(-2.25, 1.7, 5.8);
  const right = left.clone();
  right.position.x = 2.25;
  [lintel, left, right].forEach((mesh) => {
    mesh.castShadow = true;
    gate.add(mesh);
  });
  scene.add(gate);

  for (let x = -7; x <= 7; x += 2) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 12.2), gold);
    beam.position.set(x, 4.72, -0.2);
    scene.add(beam);
  }

  addFloorPath();
  addWallPlaque("Scroll Gallery", -6.4, 2.9, -5.92);
  addWallPlaque("Imperial Objects", 0, 2.9, -5.92);
  addWallPlaque("Ceramic Craft", 6.4, 2.9, -5.92);
}

function makeWall(x, y, z, w, h, d) {
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: 0x4b3126, roughness: 0.67 }),
  );
  wall.position.set(x, y, z);
  wall.receiveShadow = true;
  scene.add(wall);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(w || 0.2, 0.12, d || 0.2), gold);
  rail.position.set(x, 1.03, z + (d > w ? 0 : 0.16));
  scene.add(rail);
}

function addFloorPath() {
  const carpet = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 13.2),
    new THREE.MeshStandardMaterial({
      color: 0x76251f,
      roughness: 0.76,
      map: makeCarpetTexture(),
    }),
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.y = 0.012;
  carpet.receiveShadow = true;
  scene.add(carpet);

  const borderGeo = new THREE.BoxGeometry(0.08, 0.035, 13.2);
  [-2.24, 2.24].forEach((x) => {
    const border = new THREE.Mesh(borderGeo, gold);
    border.position.set(x, 0.04, 0);
    border.castShadow = true;
    scene.add(border);
  });
}

function addWallPlaque(text, x, y, z) {
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.45),
    new THREE.MeshStandardMaterial({
      color: 0x11100f,
      roughness: 0.42,
      metalness: 0.12,
      map: makeLabelTexture(text, 512, 128, "#f2d28f", "#15110e"),
    }),
  );
  plaque.position.set(x, y, z);
  scene.add(plaque);
}

function createArtifacts() {
  createQingmingScroll();
  createRiversScroll();
  createVase();
  createGoldCup();
  createBronzeVessel();
}

function createQingmingScroll() {
  const group = new THREE.Group();
  group.name = "qingming";
  const scroll = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 1.36),
    new THREE.MeshStandardMaterial({
      map: realTextures.qingming,
      roughness: 0.58,
      side: THREE.DoubleSide,
    }),
  );
  scroll.position.set(0, 0.06, 0);
  group.add(scroll);

  const top = makeRod(6.15, 0.045, 0xc49a57);
  top.position.y = 0.81;
  const bottom = top.clone();
  bottom.position.y = -0.81;
  group.add(top, bottom);

  group.position.set(-6.45, 1.68, -5.88);
  group.userData.artifactId = "qingming";
  scene.add(group);
  registerClickable(group, scroll);
  addHighlight(group, "qingming", 0, -0.88, 0.04, 1.85);
}

function createRiversScroll() {
  const group = new THREE.Group();
  group.name = "rivers";
  const scroll = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 1.21),
    new THREE.MeshStandardMaterial({
      map: realTextures.qianshan,
      roughness: 0.58,
      side: THREE.DoubleSide,
    }),
  );
  group.add(scroll);
  const top = makeRod(6.15, 0.045, 0xbfa465);
  top.position.y = 0.73;
  const bottom = top.clone();
  bottom.position.y = -0.73;
  group.add(top, bottom);
  group.position.set(6.45, 1.68, -5.88);
  group.userData.artifactId = "rivers";
  scene.add(group);
  registerClickable(group, scroll);
  addHighlight(group, "rivers", 0, -0.88, 0.04, 1.85);
}

function createVase() {
  const group = new THREE.Group();
  group.name = "vase";

  const points = [
    [0.28, -1.1],
    [0.44, -0.96],
    [0.58, -0.7],
    [0.7, -0.22],
    [0.62, 0.22],
    [0.52, 0.52],
    [0.35, 0.88],
    [0.26, 1.08],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(
    new THREE.LatheGeometry(points, 96),
    new THREE.MeshPhysicalMaterial({
      color: 0xf2ead7,
      roughness: 0.2,
      metalness: 0.0,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
    }),
  );
  body.castShadow = true;
  body.position.y = 1.36;
  group.add(body);

  const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.028, 16, 80), gold);
  neckRing.position.y = 2.25;
  neckRing.rotation.x = Math.PI / 2;
  const baseRing = neckRing.clone();
  baseRing.position.y = 0.25;
  baseRing.scale.set(1.2, 1.2, 1.2);
  group.add(neckRing, baseRing);

  addCase(group, 1.9, 3.1, 1.9);
  group.position.set(-2.25, 0, 0.65);
  group.userData.artifactId = "vase";
  scene.add(group);
  registerClickable(group, body);
  addPedestal(-2.25, 0.65, "vase");
  addReferencePanel(realTextures.vase, -4.15, 1.35, 0.62, 1.08, 1.58, "Reference photo");
}

function createGoldCup() {
  const group = new THREE.Group();
  group.name = "cup";

  const bowlPoints = [
    [0.08, -0.78],
    [0.34, -0.68],
    [0.48, -0.2],
    [0.5, 0.16],
    [0.42, 0.52],
    [0.26, 0.72],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const bowl = new THREE.Mesh(
    new THREE.LatheGeometry(bowlPoints, 128),
    new THREE.MeshPhysicalMaterial({
      color: 0xdba94a,
      metalness: 1,
      roughness: 0.14,
      clearcoat: 0.72,
      clearcoatRoughness: 0.04,
      emissive: 0x2d1805,
      emissiveIntensity: 0.03,
    }),
  );
  bowl.position.y = 1.38;
  bowl.castShadow = true;
  group.add(bowl);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.03, 16, 96), gold);
  rim.position.y = 1.72;
  rim.rotation.x = Math.PI / 2;
  group.add(rim);

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.48, 24), gold);
    foot.position.set(Math.cos(angle) * 0.35, 0.6, Math.sin(angle) * 0.35);
    foot.rotation.z = Math.cos(angle) * 0.14;
    foot.rotation.x = -Math.sin(angle) * 0.14;
    foot.castShadow = true;
    group.add(foot);
  }

  [-1, 1].forEach((side) => {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 14, 48, Math.PI * 1.22), gold);
    handle.position.set(side * 0.56, 1.34, 0);
    handle.rotation.y = Math.PI / 2;
    handle.rotation.z = side * Math.PI * 0.14;
    handle.castShadow = true;
    group.add(handle);
  });

  addJewels(group);
  addCase(group, 1.55, 2.15, 1.55);
  group.position.set(2.25, 0, 0.65);
  group.userData.artifactId = "cup";
  scene.add(group);
  registerClickable(group, bowl);
  addPedestal(2.25, 0.65, "cup");
  addReferencePanel(realTextures.goldCup, 4.05, 1.35, 0.62, 1.08, 1.58, "Reference photo");
}

function createBronzeVessel() {
  const group = new THREE.Group();
  group.name = "bronze";
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0x2a3a33,
    roughness: 0.58,
    metalness: 0.68,
    map: makeBronzeTexture(),
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.68, 0.95, 8), bronzeMat);
  body.position.y = 1.2;
  body.castShadow = true;
  group.add(body);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.045, 12, 80), bronzeMat);
  rim.position.y = 1.7;
  rim.rotation.x = Math.PI / 2;
  group.add(rim);

  const reliefMat = new THREE.MeshStandardMaterial({ color: 0x516b59, roughness: 0.5, metalness: 0.48 });
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const relief = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.045), reliefMat);
    relief.position.set(Math.cos(angle) * 0.73, 1.25, Math.sin(angle) * 0.73);
    relief.rotation.y = -angle;
    relief.castShadow = true;
    group.add(relief);
  }

  [-1, 1].forEach((side) => {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 14, 52), bronzeMat);
    handle.position.set(side * 0.85, 1.35, 0);
    handle.rotation.y = Math.PI / 2;
    handle.scale.y = 1.25;
    handle.castShadow = true;
    group.add(handle);
  });

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + 0.35;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.55, 18), bronzeMat);
    foot.position.set(Math.cos(angle) * 0.5, 0.55, Math.sin(angle) * 0.5);
    foot.castShadow = true;
    group.add(foot);
  }

  addCase(group, 2, 2.45, 2);
  group.position.set(0, 0, -2.05);
  group.userData.artifactId = "bronze";
  scene.add(group);
  registerClickable(group, body);
  addPedestal(0, -2.05, "bronze");
}

function makeRod(length, radius, color) {
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 24),
    new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.24 }),
  );
  rod.rotation.z = Math.PI / 2;
  rod.castShadow = true;
  return rod;
}

function addPedestal(x, z, id) {
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.35, 6), stone);
  base.position.set(x, 0.18, z);
  base.castShadow = true;
  base.receiveShadow = true;
  scene.add(base);

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.22, 0.26),
    new THREE.MeshStandardMaterial({
      map: makeLabelTexture(artifacts[id].title.split(" ").slice(0, 4).join(" "), 512, 128),
      roughness: 0.5,
    }),
  );
  label.position.set(x, 0.55, z + 0.93);
  label.rotation.x = -Math.PI * 0.18;
  scene.add(label);
}

function addCase(group, w, h, d) {
  const caseMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glass);
  caseMesh.position.y = h / 2 + 0.26;
  caseMesh.castShadow = false;
  caseMesh.receiveShadow = false;
  group.add(caseMesh);

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
    new THREE.LineBasicMaterial({ color: 0xf2d28f, transparent: true, opacity: 0.34 }),
  );
  edges.position.copy(caseMesh.position);
  group.add(edges);
}

function addReferencePanel(texture, x, y, z, width, height, caption) {
  const panelGroup = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.14, height + 0.14, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0x3d2417,
      roughness: 0.62,
      metalness: 0.1,
    }),
  );
  frame.castShadow = true;
  panelGroup.add(frame);

  const image = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.85,
      metalness: 0.02,
    }),
  );
  image.position.z = 0.03;
  panelGroup.add(image);

  const captionPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.92, 0.18),
    new THREE.MeshStandardMaterial({
      color: 0x171311,
      roughness: 0.5,
      metalness: 0.1,
      map: makeLabelTexture(caption, 512, 128, "#edd39a", "#171311"),
    }),
  );
  captionPlate.position.set(0, -(height / 2) - 0.18, 0.02);
  panelGroup.add(captionPlate);

  panelGroup.position.set(x, y, z);
  panelGroup.rotation.y = Math.PI * 0.02;
  panelGroup.scale.set(0.92, 0.92, 0.92);
  scene.add(panelGroup);
}

function addHighlight(parent, id, x, y, z, scale = 1) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.42 * scale, 0.01, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0xf5c76d, transparent: true, opacity: 0.7 }),
  );
  ring.position.set(x, y, z);
  ring.userData.highlight = id;
  parent.add(ring);
}

function addJewels(group) {
  const colors = [0x69b7a0, 0xb7332a, 0x2f72b8, 0xffd680];
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const jewel = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 18, 12),
      new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.1,
        metalness: 0.1,
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.08,
      }),
    );
    jewel.position.set(Math.cos(angle) * 0.61, 1.48, Math.sin(angle) * 0.61);
    jewel.castShadow = true;
    group.add(jewel);
  }
}

function registerClickable(group, mesh) {
  group.traverse((child) => {
    if (child.isMesh) {
      child.userData.artifactId = group.userData.artifactId;
    }
  });
  clickable.push(mesh);
}

function showArtifact(id, moveCamera = true) {
  const artifact = artifacts[id];
  selectedId = id;
  panel.classList.remove("hidden");
  titleEl.textContent = artifact.title;
  eraEl.textContent = artifact.era;
  bodyEl.textContent = artifact.body;
  interactionEl.textContent = artifact.interaction;
  focusEl.textContent = artifact.focus;

  if (moveCamera) {
    cameraGoal = artifact.camera.clone();
    targetGoal = artifact.target.clone();
  }
}

function jumpZone(zone) {
  const positions = {
    overview: [new THREE.Vector3(0, 3.45, 9.2), new THREE.Vector3(0, 1.35, -0.7)],
    scrolls: [new THREE.Vector3(0, 3.25, 5.15), new THREE.Vector3(0, 1.75, -5.9)],
    objects: [new THREE.Vector3(0, 2.75, 6.8), new THREE.Vector3(0, 1.2, 0.4)],
    ceramics: [new THREE.Vector3(-5.2, 2.8, 5.7), new THREE.Vector3(-2.2, 1.3, 0.7)],
  };
  [cameraGoal, targetGoal] = positions[zone];
}

function onPointerDown(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickable, true);
  if (hits.length) {
    const id = hits[0].object.userData.artifactId;
    if (id) showArtifact(id);
  }
}

function animate() {
  const elapsed = clock.getElapsedTime();
  const delta = clock.getDelta();

  scene.traverse((obj) => {
    if (obj.userData.artifactId && ["vase", "cup", "bronze"].includes(obj.userData.artifactId) && obj.type === "Group") {
      obj.rotation.y += delta * 0.1;
    }
    if (obj.userData.highlight) {
      obj.scale.setScalar(1 + Math.sin(elapsed * 2.4) * 0.045);
      obj.material.opacity = obj.userData.highlight === selectedId ? 0.92 : 0.46;
    }
  });

  if (cameraGoal && targetGoal) {
    camera.position.lerp(cameraGoal, 0.045);
    controls.target.lerp(targetGoal, 0.055);
    if (camera.position.distanceTo(cameraGoal) < 0.04 && controls.target.distanceTo(targetGoal) < 0.04) {
      cameraGoal = null;
      targetGoal = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

function makeCanvasTexture(width, height, draw) {
  const canvasTexture = document.createElement("canvas");
  canvasTexture.width = width;
  canvasTexture.height = height;
  const ctx = canvasTexture.getContext("2d");
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvasTexture);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

function makeFloorTexture() {
  const texture = makeCanvasTexture(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#2b2521";
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 128) {
      for (let y = 0; y < h; y += 128) {
        ctx.strokeStyle = "rgba(231, 202, 146, 0.16)";
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 3, y + 3, 122, 122);
        ctx.fillStyle = `rgba(255,255,255,${(x + y) % 256 === 0 ? 0.025 : 0.01})`;
        ctx.fillRect(x, y, 128, 128);
      }
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

function makeCarpetTexture() {
  const texture = makeCanvasTexture(512, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#7b251f";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#d6a84d";
    ctx.lineWidth = 18;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    ctx.lineWidth = 5;
    for (let y = 74; y < h - 74; y += 82) {
      ctx.beginPath();
      ctx.moveTo(78, y);
      ctx.bezierCurveTo(160, y - 45, 350, y + 45, 434, y);
      ctx.stroke();
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  return texture;
}

function makeLabelTexture(text, width = 512, height = 160, fg = "#f1d498", bg = "#1a1511") {
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(230, 188, 100, 0.7)";
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = fg;
    ctx.font = "700 34px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    wrapText(ctx, text, w / 2, h / 2, w - 68, 36);
  });
}

function makeBronzeTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#2e443b";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(${70 + Math.random() * 70}, ${105 + Math.random() * 80}, ${80 + Math.random() * 70}, ${0.08 + Math.random() * 0.1})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 4, 2 + Math.random() * 4);
    }
    ctx.strokeStyle = "rgba(155, 190, 150, 0.14)";
    ctx.lineWidth = 3;
    for (let y = 38; y < h; y += 74) {
      ctx.strokeRect(40, y, w - 80, 28);
    }
  });
}

function drawInkHouse(ctx, x, y, size) {
  ctx.fillStyle = "rgba(81, 52, 28, 0.56)";
  ctx.fillRect(x - size * 0.5, y, size, size * 0.55);
  ctx.beginPath();
  ctx.moveTo(x - size * 0.68, y);
  ctx.lineTo(x, y - size * 0.42);
  ctx.lineTo(x + size * 0.68, y);
  ctx.closePath();
  ctx.fillStyle = "rgba(58, 37, 20, 0.67)";
  ctx.fill();
}

function drawPerson(ctx, x, y) {
  ctx.strokeStyle = "rgba(51, 33, 20, 0.72)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 12, 4, 0, Math.PI * 2);
  ctx.moveTo(x, y - 8);
  ctx.lineTo(x, y + 13);
  ctx.moveTo(x, y);
  ctx.lineTo(x - 9, y + 8);
  ctx.moveTo(x, y);
  ctx.lineTo(x + 9, y + 8);
  ctx.stroke();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  lines.push(line);
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((row, i) => ctx.fillText(row, x, startY + i * lineHeight));
}

function toggleAudio() {
  if (!audioContext) {
    audioContext = new AudioContext();
    const master = audioContext.createGain();
    master.gain.value = 0.045;
    master.connect(audioContext.destination);

    const oscA = audioContext.createOscillator();
    const oscB = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    oscA.type = "sine";
    oscB.type = "triangle";
    oscA.frequency.value = 196;
    oscB.frequency.value = 293.66;
    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(master);
    oscA.start();
    oscB.start();
    audioNodes = { master };
  }

  const active = audioToggle.getAttribute("aria-pressed") === "true";
  audioToggle.setAttribute("aria-pressed", String(!active));
  audioToggle.classList.toggle("active", !active);
  audioNodes.master.gain.setTargetAtTime(active ? 0 : 0.045, audioContext.currentTime, 0.05);
}

document.querySelectorAll("[data-artifact]").forEach((button) => {
  button.addEventListener("click", () => showArtifact(button.dataset.artifact));
});

document.querySelectorAll("[data-zone]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-zone]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    jumpZone(button.dataset.zone);
  });
});

closePanel.addEventListener("click", () => panel.classList.add("hidden"));
audioToggle.addEventListener("click", toggleAudio);
window.addEventListener("pointerdown", onPointerDown);
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
