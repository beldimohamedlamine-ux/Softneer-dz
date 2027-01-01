import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { t } from './i18n/engine.js';

const POLES = [
  {
    id: 'qualite',
    shortName: 'Qualité',
    brandSuffix: 'Qualité',
    roleLabel: 'La zone contrôlée & conformité ISO',
    tagline: 'Contrôle lots, non-conformités & actions CAPA',
    desc: 'Plans d’inspection à réception et en production, suivi des écarts, workflow CAPA horodaté et libération documentée des lots.',
    accent: 0x60a5fa,
    accentHex: '#60A5FA',
    pos: [0.65, 0, -1.55],
    anchorY: 3.98,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>'
  },
  {
    id: 'lims',
    shortName: 'LIMS',
    brandSuffix: 'LIMS',
    roleLabel: 'Le laboratoire & contrôle analytique',
    tagline: 'Échantillons, analyses, certificats CoA & traçabilité',
    desc: 'Gestion complète du laboratoire : réception d’échantillons, analyses physico-chimiques et microbiologiques, résultats hors spécifications et certificats d’analyse (CoA).',
    accent: 0x38bdf8,
    accentHex: '#38BDF8',
    pos: [-2.65, 0, 1.35],
    anchorY: 1.82,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 3v6l-4.5 8.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-2.5L14 9V3"></path></svg>'
  },
  {
    id: 'inventaire',
    shortName: 'Stocks',
    brandSuffix: 'Stocks',
    roleLabel: 'L’entrepôt & la logistique',
    tagline: 'Multi-dépôts, seuils d’alerte & valorisation PMP',
    desc: 'Traçabilité complète des mouvements de stock, lots et emplacements, alertes de réapprovisionnement automatiques et inventaires tournants.',
    accent: 0xf472b6,
    accentHex: '#F472B6',
    pos: [-2.65, 0, -1.15],
    rotY: Math.PI / 2,
    anchorY: 2.05,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>'
  },
  {
    id: 'ventes',
    shortName: 'Commercial',
    brandSuffix: 'Commercial',
    roleLabel: 'Le pôle ventes & approvisionnements',
    tagline: 'Devis, commandes, bons de livraison & achats',
    desc: 'Cycle commercial et achats fournisseurs intégré : tarification, remises, bons de livraison, suivi clients et réceptions fournisseurs.',
    accent: 0xfb923c,
    accentHex: '#FB923C',
    pos: [-0.85, 0, 1.85],
    anchorY: 1.75,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>'
  },
  {
    id: 'hrm',
    shortName: 'HRM+',
    brandSuffix: 'HRM+',
    roleLabel: 'Les ressources humaines & la paie',
    tagline: 'Passerelle native HRM+, paie LF 2022 & ZKTeco',
    desc: 'Connexion native avec HRM+ : pointage biométrique ZKTeco, paie algérienne LF 2022, déclarations CNAS/DGI et gestion des effectifs.',
    accent: 0x34d399,
    accentHex: '#34D399',
    pos: [1.05, 0, 2.75],
    anchorY: 1.52,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
  },
  {
    id: 'gmao',
    shortName: 'GMAO',
    brandSuffix: 'GMAO',
    roleLabel: 'L’atelier de production & maintenance',
    tagline: 'Préventif, curatif, équipements & pièces',
    desc: 'Planification de la maintenance préventive, interventions curatives sur ligne, gestion des pièces détachées et disponibilité parc machines.',
    accent: 0xfbbf24,
    accentHex: '#FBBF24',
    pos: [2.75, 0, 0.45],
    anchorY: 2.12,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>'
  },
  {
    id: 'bi',
    shortName: 'NexIA · BI',
    brandSuffix: 'BI & Data',
    roleLabel: 'Le cube décisionnel & analytique',
    tagline: 'Tableaux de bord consolidés & indicateurs temps réel',
    desc: 'Agrégation instantanée des flux issus des pôles opérationnels : indicateurs qualité, rotation des stocks, suivi RH et performance industrielle.',
    accent: 0xa855f7,
    accentHex: '#A855F7',
    pos: [0.65, 0, 0.65],
    anchorY: 1.28,
    iconSvg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
  }
];

function createRoundedRectShape(width, depth, radius) {
  const w = width / 2;
  const d = depth / 2;
  const r = Math.min(radius, w, d);
  const s = new THREE.Shape();
  s.moveTo(-w + r, -d);
  s.lineTo(w - r, -d);
  s.quadraticCurveTo(w, -d, w, -d + r);
  s.lineTo(w, d - r);
  s.quadraticCurveTo(w, d, w - r, d);
  s.lineTo(-w + r, d);
  s.quadraticCurveTo(-w, d, -w, d - r);
  s.lineTo(-w, -d + r);
  s.quadraticCurveTo(-w, -d, -w + r, -d);
  return s;
}

function createSlabLayer(width, depth, radius, thickness, bevel = 0.04) {
  const shape = createRoundedRectShape(width, depth, radius);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16
  });
  geom.rotateX(Math.PI / 2);
  return geom;
}

function createGlowTexture(innerHex, outerRgba = 'rgba(0,0,0,0)') {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.32, innerHex);
  g.addColorStop(1, outerRgba);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function createSparkleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.translate(32, 32);
  ctx.fillStyle = '#f3e8ff';
  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(angle) * 22, Math.sin(angle) * 22);
    ctx.lineTo(Math.cos(angle + Math.PI / 4) * 5, Math.sin(angle + Math.PI / 4) * 5);
  }
  ctx.closePath();
  ctx.fill();
  return new THREE.CanvasTexture(c);
}

function buildRoundedPath(points, cornerRadius = 0.28) {
  const curvePath = new THREE.CurvePath();
  if (points.length < 2) return curvePath;
  if (points.length === 2) {
    curvePath.add(new THREE.LineCurve3(points[0], points[1]));
    return curvePath;
  }

  let prevEnd = points[0].clone();
  for (let i = 1; i < points.length - 1; i += 1) {
    const curr = points[i];
    const next = points[i + 1];
    const dirIn = new THREE.Vector3().subVectors(curr, prevEnd);
    const dirOut = new THREE.Vector3().subVectors(next, curr);
    const lenIn = dirIn.length();
    const lenOut = dirOut.length();
    const r = Math.min(cornerRadius, lenIn * 0.45, lenOut * 0.45);

    dirIn.normalize();
    dirOut.normalize();

    const cornerStart = curr.clone().addScaledVector(dirIn, -r);
    const cornerEnd = curr.clone().addScaledVector(dirOut, r);

    if (prevEnd.distanceTo(cornerStart) > 0.001) {
      curvePath.add(new THREE.LineCurve3(prevEnd, cornerStart));
    }
    curvePath.add(new THREE.QuadraticBezierCurve3(cornerStart, curr.clone(), cornerEnd));
    prevEnd = cornerEnd;
  }

  const last = points[points.length - 1];
  if (prevEnd.distanceTo(last) > 0.001) {
    curvePath.add(new THREE.LineCurve3(prevEnd, last));
  }
  return curvePath;
}

export function initNexereDiorama() {
  const root = document.querySelector('[data-nexere-diorama]');
  if (!root) return;

  const sectionEl = root.closest('.nexere-diorama-section');
  const canvas = root.querySelector('[data-nexere-canvas]');
  const labelsLayer = root.querySelector('[data-nexere-labels]');
  const fallbackEl = root.querySelector('[data-nexere-fallback]');
  const poleBtns = Array.from(document.querySelectorAll('[data-nexere-pole]'));
  const browseBtn = document.querySelector('[data-nexere-browse]');

  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    if (fallbackEl) fallbackEl.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();

  // Studio Global Illumination via RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if ('environmentIntensity' in scene) {
    scene.environmentIntensity = 0.36;
  }
  pmrem.dispose();

  // True Isometric Orthographic Camera (parallel verticals like Qalyza!)
  const BASE_FRUSTUM = 11.5;
  const camera = new THREE.OrthographicCamera(-BASE_FRUSTUM, BASE_FRUSTUM, BASE_FRUSTUM, -BASE_FRUSTUM, 0.1, 80);
  const ISO_OFFSET = new THREE.Vector3(14, 11.2, 14);
  const CAMPUS_CENTER = new THREE.Vector3(0.08, 0.78, 0.32);
  const CAM_FORWARD = ISO_OFFSET.clone().negate().normalize();
  const CAM_RIGHT = new THREE.Vector3().crossVectors(CAM_FORWARD, new THREE.Vector3(0, 1, 0)).normalize();

  const getOverviewTarget = () => {
    const w = root.clientWidth || window.innerWidth || 860;
    const h = root.clientHeight || 540;
    if (window.innerWidth >= 1024) {
      const aspect = w / h;
      const frustumW = BASE_FRUSTUM * aspect;
      const isRtl = document.documentElement.dir === 'rtl';
      // Full-bleed desktop canvas: frame campus cleanly on the right (LTR) or left (RTL)
      const target = CAMPUS_CENTER.clone();
      target.y = 1.05;
      return target.addScaledVector(CAM_RIGHT, (isRtl ? 0.195 : -0.195) * frustumW);
    }
    return CAMPUS_CENTER.clone();
  };

  const currentLookAt = getOverviewTarget();
  const targetLookAt = currentLookAt.clone();
  let currentZoom = 1.0;
  let targetZoom = 1.0;

  // Architectural Studio Lighting
  const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x09111e, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xf1f5f9, 2.25);
  keyLight.position.set(10, 18, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 42;
  const sc = 8.2;
  keyLight.shadow.camera.left = -sc;
  keyLight.shadow.camera.right = sc;
  keyLight.shadow.camera.top = sc;
  keyLight.shadow.camera.bottom = -sc;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.75);
  fillLight.position.set(-12, 8, -10);
  scene.add(fillLight);

  const campusGroup = new THREE.Group();
  scene.add(campusGroup);

  // -------------------------------------------------------------------------
  // 1. Multi-Layered Architectural Campus Slab (Dalle + Glowing Rim + Plots)
  // -------------------------------------------------------------------------
  const SLAB_CX = 0.08;
  const SLAB_CZ = 0.32;
  const topSlabMat = new THREE.MeshStandardMaterial({
    color: 0x333f4b,
    roughness: 0.82,
    metalness: 0.08
  });
  const topSlab = new THREE.Mesh(createSlabLayer(9.35, 8.05, 0.58, 0.18, 0.045), topSlabMat);
  topSlab.position.set(SLAB_CX, 0.02, SLAB_CZ);
  topSlab.receiveShadow = true;
  topSlab.castShadow = true;
  campusGroup.add(topSlab);

  // Glowing Neon Rim Groove (between top & lower slab)
  const rimGlowMat = new THREE.MeshStandardMaterial({
    color: 0x5eead4,
    emissive: 0x2dd4bf,
    emissiveIntensity: 1.9,
    roughness: 0.2
  });
  const rimLayer = new THREE.Mesh(createSlabLayer(9.43, 8.13, 0.6, 0.055, 0.01), rimGlowMat);
  rimLayer.position.set(SLAB_CX, -0.17, SLAB_CZ);
  campusGroup.add(rimLayer);

  const bottomSlabMat = new THREE.MeshStandardMaterial({
    color: 0x1e2730,
    roughness: 0.75,
    metalness: 0.14
  });
  const bottomSlab = new THREE.Mesh(createSlabLayer(9.53, 8.23, 0.62, 0.16, 0.035), bottomSlabMat);
  bottomSlab.position.set(SLAB_CX, -0.24, SLAB_CZ);
  bottomSlab.receiveShadow = true;
  campusGroup.add(bottomSlab);

  // Soft Ambient Rim Halo Underneath Slab
  const underHaloTex = createGlowTexture('rgba(45, 212, 191, 0.36)');
  const underHalo = new THREE.Mesh(
    new THREE.PlaneGeometry(12.6, 11.2),
    new THREE.MeshBasicMaterial({
      map: underHaloTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  underHalo.rotation.x = -Math.PI / 2;
  underHalo.position.set(SLAB_CX, -0.44, SLAB_CZ);
  campusGroup.add(underHalo);

  // Raised Architectural Sidewalk Plots (leaving dark roadway avenues between zones)
  const plotMat = new THREE.MeshStandardMaterial({
    color: 0x3f4d5b,
    roughness: 0.85,
    metalness: 0.06
  });
  const addPlot = (w, d, x, z) => {
    const p = new THREE.Mesh(new RoundedBoxGeometry(w, 0.05, d, 3, 0.02), plotMat);
    p.position.set(x, 0.035, z);
    p.receiveShadow = true;
    campusGroup.add(p);
  };
  addPlot(2.45, 2.45, 0.65, -1.55);   // Central Tower plot
  addPlot(2.35, 3.05, -2.65, -1.15);  // Warehouse plot (rotated +90deg facing courtyard)
  addPlot(2.55, 1.92, -2.65, 1.35);   // Cleanroom plot
  addPlot(1.88, 1.78, -0.85, 1.85);   // Commercial office plot
  addPlot(2.65, 1.58, 1.05, 2.75);    // HRM+ plot
  addPlot(2.75, 2.75, 2.75, 0.25);    // Factory + silos plot

  // -------------------------------------------------------------------------
  // 2. Shared Architectural Materials & Helpers
  // -------------------------------------------------------------------------
  const MAT = {
    wallMain: () => new THREE.MeshStandardMaterial({ color: 0x4b5968, roughness: 0.72, metalness: 0.1 }),
    wallDark: () => new THREE.MeshStandardMaterial({ color: 0x2b3540, roughness: 0.78, metalness: 0.14 }),
    wallLight: () => new THREE.MeshStandardMaterial({ color: 0x627384, roughness: 0.65, metalness: 0.12 }),
    roofDeck: () => new THREE.MeshStandardMaterial({ color: 0x252f39, roughness: 0.85, metalness: 0.1 }),
    cornice: () => new THREE.MeshStandardMaterial({ color: 0x738598, roughness: 0.58, metalness: 0.16 }),
    steelSilo: () => new THREE.MeshStandardMaterial({ color: 0x232c35, roughness: 0.24, metalness: 0.84 }),
    winWarm: () => new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 1.15, roughness: 0.2 }),
    winCool: () => new THREE.MeshStandardMaterial({ color: 0xdbeafe, emissive: 0x93c5fd, emissiveIntensity: 0.72, roughness: 0.2 }),
    winUnlit: () => new THREE.MeshStandardMaterial({ color: 0x1b242e, roughness: 0.3, metalness: 0.4 }),
    glassClear: () => new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.34, roughness: 0.08, metalness: 0.25 }),
    beaconRed: () => new THREE.MeshStandardMaterial({ color: 0xff4d4d, emissive: 0xef4444, emissiveIntensity: 2.4, roughness: 0.2 })
  };

  const redGlowTex = createGlowTexture('rgba(239, 68, 68, 0.85)');
  const cyanGlowTex = createGlowTexture('rgba(56, 189, 248, 0.85)');
  const violetGlowTex = createGlowTexture('rgba(168, 85, 247, 0.85)');
  const sparkleTex = createSparkleTexture();

  const buildingGroups = new Map();
  const raycastMeshes = [];
  const animatedBeacons = [];
  const labelEntries = [];
  let towerEmblem = null;
  let biCubeMesh = null;

  const addRBox = (parent, w, h, d, x, y, z, mat, r = 0.03) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const addRedBeacon = (parent, x, y, z, pulse = false) => {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), MAT.beaconRed());
    bulb.position.set(x, y, z);
    parent.add(bulb);

    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: redGlowTex,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    sprite.scale.set(0.38, 0.38, 1);
    sprite.position.set(x, y, z);
    parent.add(sprite);
    animatedBeacons.push({ bulb, sprite, pulse, phase: Math.random() * Math.PI * 2 });
  };

  // -------------------------------------------------------------------------
  // 3. Construct the 7 Signature Architectural Buildings
  // -------------------------------------------------------------------------
  POLES.forEach((pole) => {
    const group = new THREE.Group();
    group.position.set(pole.pos[0], 0.06, pole.pos[2]);
    if (pole.rotY) group.rotation.y = pole.rotY;
    group.userData.poleId = pole.id;

    const wallMain = MAT.wallMain();
    const wallDark = MAT.wallDark();
    const wallLight = MAT.wallLight();
    const roofDeck = MAT.roofDeck();
    const cornice = MAT.cornice();
    const winWarm = MAT.winWarm();
    const winCool = MAT.winCool();
    const winUnlit = MAT.winUnlit();

    if (pole.id === 'qualite') {
      // --- 1. CENTRAL TOWER (Qualité — inspired by eQMS) ---
      addRBox(group, 2.2, 0.14, 2.2, 0, 0.07, 0, wallDark, 0.03);
      addRBox(group, 1.92, 0.1, 1.92, 0, 0.18, 0, cornice, 0.02);

      // Core structural frame
      const tw = 1.76;
      const th = 3.15;
      addRBox(group, tw, th, tw, 0, 0.23 + th / 2, 0, wallMain, 0.035);

      // Ground-floor double-height glazed entrance lobby
      addRBox(group, 0.82, 0.36, 0.06, 0, 0.42, tw / 2 + 0.01, winWarm, 0.01);
      addRBox(group, 0.92, 0.05, 0.18, 0, 0.62, tw / 2 + 0.05, cornice, 0.01);

      // 4x6 Individual Recessed Window Panes on All 4 Facades!
      const winPattern = [
        [1, 1, 2, 0],
        [2, 1, 1, 1],
        [1, 0, 1, 2],
        [1, 1, 2, 1],
        [0, 2, 1, 1],
        [1, 1, 0, 1]
      ];
      for (let floor = 0; floor < 6; floor += 1) {
        const wy = 0.86 + floor * 0.42;
        // Horizontal spandrel ledge
        addRBox(group, tw + 0.03, 0.04, tw + 0.03, 0, wy - 0.19, 0, wallLight, 0.01);

        for (let col = 0; col < 4; col += 1) {
          const offset = -0.54 + col * 0.36;
          const stateA = winPattern[floor][col];
          const stateB = winPattern[(floor + 2) % 6][(col + 1) % 4];
          const pickMat = (st) => (st === 1 ? winWarm : st === 2 ? winCool : winUnlit);

          // Front (+Z) & Back (-Z)
          const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.03), pickMat(stateA));
          pFront.position.set(offset, wy, tw / 2 + 0.005);
          group.add(pFront);

          const pBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.03), pickMat(stateB));
          pBack.position.set(offset, wy, -tw / 2 - 0.005);
          group.add(pBack);

          // Right (+X) & Left (-X)
          const pRight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.24), pickMat(stateB));
          pRight.position.set(tw / 2 + 0.005, wy, offset);
          group.add(pRight);

          const pLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.24), pickMat(stateA));
          pLeft.position.set(-tw / 2 - 0.005, wy, offset);
          group.add(pLeft);
        }
      }

      // Roof Parapet Cornice + Recessed Roof Deck
      const roofY = 0.23 + th;
      addRBox(group, tw + 0.14, 0.12, tw + 0.14, 0, roofY + 0.04, 0, cornice, 0.025);
      addRBox(group, tw - 0.12, 0.06, tw - 0.12, 0, roofY + 0.08, 0, roofDeck, 0.01);

      // 4 Corner Aviation Red Beacons
      const bc = tw / 2 + 0.01;
      addRedBeacon(group, -bc, roofY + 0.14, -bc);
      addRedBeacon(group, bc, roofY + 0.14, -bc);
      addRedBeacon(group, -bc, roofY + 0.14, bc);
      addRedBeacon(group, bc, roofY + 0.14, bc);

      // Mast + Sculpted 3D Glowing Ring Emblem on Roof
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.28, 8), cornice);
      mast.position.set(0, roofY + 0.22, 0);
      group.add(mast);

      const emblemMat = new THREE.MeshStandardMaterial({
        color: 0x67e8f9,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.5,
        roughness: 0.2,
        metalness: 0.3
      });
      towerEmblem = new THREE.Group();
      towerEmblem.position.set(0, roofY + 0.52, 0);
      const torus = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 12, 28), emblemMat);
      const tail = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.055, 0.055, 2, 0.015), emblemMat);
      tail.position.set(0.16, -0.16, 0);
      tail.rotation.z = -Math.PI / 4;
      towerEmblem.add(torus, tail);
      towerEmblem.rotation.y = Math.PI / 4;
      group.add(towerEmblem);
    } else if (pole.id === 'inventaire') {
      // --- 2. LOGISTICS WAREHOUSE (Stocks — inspired by AMS, facing courtyard) ---
      const ww = 2.68;
      const wh = 1.25;
      const wd = 1.92;
      addRBox(group, ww, wh, wd, 0, wh / 2, 0, wallMain, 0.03);

      // Extruded Low-Slope Gable Roof with Overhanging Eaves
      const gableShape = new THREE.Shape();
      const hw = ww / 2 + 0.08;
      gableShape.moveTo(-hw, 0);
      gableShape.lineTo(0, 0.34);
      gableShape.lineTo(hw, 0);
      gableShape.closePath();
      const gableGeom = new THREE.ExtrudeGeometry(gableShape, {
        depth: wd + 0.12,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2
      });
      const gableMesh = new THREE.Mesh(gableGeom, wallLight);
      gableMesh.position.set(0, wh - 0.01, -(wd + 0.12) / 2);
      gableMesh.castShadow = true;
      gableMesh.receiveShadow = true;
      group.add(gableMesh);

      // 2 Closed Ribbed Roller Doors (facing central courtyard)
      [-0.82, 0].forEach((bx) => {
        addRBox(group, 0.62, 0.82, 0.05, bx, 0.42, wd / 2 - 0.005, wallDark, 0.01);
        for (let sIdx = 0; sIdx < 6; sIdx += 1) {
          addRBox(group, 0.56, 0.025, 0.06, bx, 0.14 + sIdx * 0.12, wd / 2 + 0.005, cornice, 0.005);
        }
      });

      // 1 Open Illuminated Bay with Miniature 3D Stocked Shelves Inside!
      const openX = 0.82;
      const doorZ = wd / 2;
      // Dark interior backplate + warm ceiling light strip + side/top door frame jambs
      addRBox(group, 0.62, 0.82, 0.04, openX, 0.42, doorZ + 0.005, roofDeck, 0.005);
      addRBox(group, 0.56, 0.04, 0.09, openX, 0.8, doorZ + 0.03, winWarm, 0.005);
      addRBox(group, 0.045, 0.84, 0.1, openX - 0.31, 0.42, doorZ + 0.03, cornice, 0.005);
      addRBox(group, 0.045, 0.84, 0.1, openX + 0.31, 0.42, doorZ + 0.03, cornice, 0.005);
      const boxColors = [0xf472b6, 0x38bdf8, 0xfbbf24, 0x34d399];
      for (let tier = 0; tier < 3; tier += 1) {
        const sy = 0.14 + tier * 0.23;
        addRBox(group, 0.54, 0.026, 0.09, openX, sy, doorZ + 0.045, cornice, 0.005);
        for (let bIdx = 0; bIdx < 3; bIdx += 1) {
          const bMat = new THREE.MeshStandardMaterial({
            color: boxColors[(tier + bIdx) % boxColors.length],
            emissive: boxColors[(tier + bIdx) % boxColors.length],
            emissiveIntensity: 0.95
          });
          addRBox(group, 0.125, 0.125, 0.075, openX - 0.165 + bIdx * 0.165, sy + 0.078, doorZ + 0.052, bMat, 0.01);
        }
      }
    } else if (pole.id === 'lims') {
      // --- 3. LABORATORY & LIMS HALL (LIMS — inspired by EMS) ---
      const qw = 2.25;
      const qh = 1.05;
      const qd = 1.62;
      addRBox(group, qw, qh, qd, 0, qh / 2, 0, wallMain, 0.03);
      addRBox(group, qw + 0.1, 0.08, qd + 0.1, 0, qh + 0.03, 0, cornice, 0.02);

      // Sloped Glowing Skylight Roof Monitor
      const skyMonitor = addRBox(group, 1.35, 0.26, 0.78, -0.22, qh + 0.16, 0, wallLight, 0.02);
      skyMonitor.rotation.x = 0.14;
      for (let k = 0; k < 5; k += 1) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.66), winCool);
        pane.position.set(-0.7 + k * 0.24, qh + 0.29, 0.02);
        pane.rotation.x = 0.14;
        group.add(pane);
      }

      // 4 Lit Clerestory Windows on Front Wall + Protruding Airlock Vestibule
      for (let wIdx = 0; wIdx < 4; wIdx += 1) {
        const wm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.04), winWarm);
        wm.position.set(0.05 + wIdx * 0.3, 0.72, qd / 2 + 0.005);
        group.add(wm);
      }
      addRBox(group, 0.48, 0.68, 0.36, -0.72, 0.34, qd / 2 + 0.16, wallLight, 0.02);
      addRBox(group, 0.22, 0.46, 0.04, -0.72, 0.25, qd / 2 + 0.34, winCool, 0.01);

      // 2 Detailed Rooftop HVAC Chiller Units with Dark Fan Grilles
      [0.62, 0.92].forEach((hx, idx) => {
        const hz = idx === 0 ? -0.28 : 0.22;
        addRBox(group, 0.36, 0.22, 0.36, hx, qh + 0.16, hz, cornice, 0.02);
        const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 14), roofDeck);
        fan.position.set(hx, qh + 0.27, hz);
        group.add(fan);
      });

      // Pulsing Red Gyrophare Alert Beacon
      addRedBeacon(group, 0.88, qh + 0.16, qd / 2 - 0.15, true);
    } else if (pole.id === 'ventes') {
      // --- 4. TWO-STORY GLAZED CORNER OFFICE (Commercial — inspired by VMS) ---
      // Ground floor base + interior warm floor
      addRBox(group, 1.58, 0.08, 1.48, 0, 0.04, 0, cornice, 0.02);
      addRBox(group, 0.92, 0.68, 1.42, -0.3, 0.42, 0, wallMain, 0.025);
      addRBox(group, 1.52, 0.68, 0.72, 0, 0.42, -0.35, wallMain, 0.025);

      // Open Glazed Corner Room (+X, +Z) with Warm Interior & Conference Table!
      const floorWarm = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.45, roughness: 0.6 });
      addRBox(group, 0.72, 0.04, 0.72, 0.36, 0.1, 0.34, floorWarm, 0.01);
      addRBox(group, 0.34, 0.12, 0.22, 0.34, 0.18, 0.34, cornice, 0.01); // mini desk
      // Corner slender column
      addRBox(group, 0.06, 0.68, 0.06, 0.71, 0.42, 0.69, cornice, 0.01);
      // Transparent glass panes
      const glassMat = MAT.glassClear();
      addRBox(group, 0.66, 0.62, 0.03, 0.38, 0.42, 0.69, glassMat, 0.005);
      addRBox(group, 0.03, 0.62, 0.66, 0.71, 0.42, 0.36, glassMat, 0.005);

      // First-floor ceiling slab + Glass Balcony Railing
      addRBox(group, 1.64, 0.08, 1.54, 0, 0.78, 0, cornice, 0.02);
      addRBox(group, 0.76, 0.18, 0.025, 0.38, 0.9, 0.72, glassMat, 0.005);
      addRBox(group, 0.025, 0.18, 0.76, 0.76, 0.9, 0.34, glassMat, 0.005);

      // Recessed 2nd-story Penthouse + Lit Windows + Rooftop AC
      addRBox(group, 1.06, 0.58, 1.02, -0.22, 1.1, -0.18, wallLight, 0.025);
      addRBox(group, 1.14, 0.07, 1.1, -0.22, 1.42, -0.18, cornice, 0.02);
      addRBox(group, 0.24, 0.24, 0.03, -0.4, 1.12, 0.33, winWarm, 0.005);
      addRBox(group, 0.24, 0.24, 0.03, -0.04, 1.12, 0.33, winCool, 0.005);
      addRBox(group, 0.03, 0.24, 0.24, 0.31, 1.12, -0.04, winWarm, 0.005);
      addRBox(group, 0.32, 0.16, 0.24, -0.22, 1.52, -0.18, wallDark, 0.015);
    } else if (pole.id === 'hrm') {
      // --- 5. TECHNICAL LAB / HRM+ PAVILION (HRM+ — inspired by LIMS) ---
      const lw = 2.35;
      const lh = 0.78;
      const ld = 1.25;
      addRBox(group, lw + 0.1, 0.08, ld + 0.1, 0, 0.04, 0, wallDark, 0.02);
      addRBox(group, lw, lh, ld, 0, 0.08 + lh / 2, 0, wallMain, 0.025);
      addRBox(group, lw + 0.14, 0.09, ld + 0.14, 0, 0.08 + lh + 0.04, 0, cornice, 0.02);

      // Emerald/Teal Accent Trim Band
      const hrmTrimMat = new THREE.MeshStandardMaterial({
        color: pole.accent,
        emissive: pole.accent,
        emissiveIntensity: 0.85
      });
      addRBox(group, lw + 0.04, 0.035, ld + 0.04, 0, 0.08 + lh - 0.04, 0, hrmTrimMat, 0.01);

      // 6 Lit Windows Along Front & Back
      for (let i = 0; i < 6; i += 1) {
        const wx = -0.88 + i * 0.35;
        const m = i % 3 === 1 ? winCool : winWarm;
        addRBox(group, 0.22, 0.26, 0.03, wx, 0.48, ld / 2 + 0.005, m, 0.005);
      }

      // 5 Cylindrical Rooftop Exhaust Stacks with Flared Caps
      for (let sIdx = 0; sIdx < 5; sIdx += 1) {
        const sx = -0.76 + sIdx * 0.38;
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.34, 12), wallLight);
        stack.position.set(sx, 0.08 + lh + 0.24, 0);
        stack.castShadow = true;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.05, 12), cornice);
        cap.position.set(sx, 0.08 + lh + 0.42, 0);
        group.add(stack, cap);
      }
    } else if (pole.id === 'gmao') {
      // --- 6. SAW-TOOTH INDUSTRIAL FACTORY & SILOS (GMAO — inspired by MES) ---
      const fw = 2.35;
      const fh = 1.12;
      const fd = 2.05;
      addRBox(group, fw, fh, fd, 0, fh / 2, 0.22, wallMain, 0.03);

      // Golden-Amber LED Trim Line Under Roofline
      const goldTrim = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.1
      });
      addRBox(group, fw + 0.04, 0.038, fd + 0.04, 0, fh - 0.03, 0.22, goldTrim, 0.01);

      // 4 Real Extruded Saw-Tooth Prisms + Glowing North-Light Skylights!
      const shedCount = 4;
      const shedDepth = (fd - 0.12) / shedCount;
      const shedShape = new THREE.Shape();
      shedShape.moveTo(0, 0);
      shedShape.lineTo(shedDepth, 0);
      shedShape.lineTo(shedDepth, 0.36);
      shedShape.closePath();

      const shedGeom = new THREE.ExtrudeGeometry(shedShape, {
        depth: fw - 0.08,
        bevelEnabled: false
      });
      shedGeom.rotateY(-Math.PI / 2);

      for (let i = 0; i < shedCount; i += 1) {
        const zStart = 0.22 - (fd - 0.12) / 2 + i * shedDepth;
        const shed = new THREE.Mesh(shedGeom, wallLight);
        shed.position.set((fw - 0.08) / 2, fh, zStart);
        shed.castShadow = true;
        shed.receiveShadow = true;
        group.add(shed);

        // Vertical glowing skylight face on each saw-tooth!
        const sky = new THREE.Mesh(new THREE.BoxGeometry(fw - 0.16, 0.28, 0.03), winWarm);
        sky.position.set(0, fh + 0.16, zStart + shedDepth + 0.008);
        group.add(sky);
      }

      // 5 Side Factory Windows (-X facing central courtyard) + Front Roller Door (+Z)
      for (let i = 0; i < 5; i += 1) {
        addRBox(group, 0.03, 0.26, 0.24, -fw / 2 - 0.005, 0.72, -0.45 + i * 0.34, winWarm, 0.005);
      }
      addRBox(group, 0.76, 0.78, 0.04, 0, 0.4, 0.22 + fd / 2, wallDark, 0.01);
      for (let rIdx = 0; rIdx < 6; rIdx += 1) {
        addRBox(group, 0.7, 0.025, 0.05, 0, 0.12 + rIdx * 0.11, 0.22 + fd / 2 + 0.005, cornice, 0.005);
      }

      // 2 Tall Brushed-Steel Industrial Silos Behind Factory with Red Beacons
      const siloMat = MAT.steelSilo();
      [-0.56, 0.52].forEach((sx, idx) => {
        const sh = idx === 0 ? 2.15 : 1.85;
        const sz = -1.18;
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, sh, 24), siloMat);
        cyl.position.set(sx, sh / 2, sz);
        cyl.castShadow = true;
        cyl.receiveShadow = true;

        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.38, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
          siloMat
        );
        dome.position.set(sx, sh, sz);
        dome.castShadow = true;

        // Tension ring bands
        [0.6, 1.25].forEach((ry) => {
          if (ry < sh) {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.386, 0.015, 8, 24), cornice);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(sx, ry, sz);
            group.add(ring);
          }
        });

        group.add(cyl, dome);
        addRedBeacon(group, sx, sh + 0.41, sz);
      });
    } else if (pole.id === 'bi') {
      // --- 7. GLOWING AI / BI GLASS CUBE (NexIA · BI — inspired by Lya) ---
      addRBox(group, 0.86, 0.08, 0.86, 0, 0.04, 0, wallDark, 0.02);

      // Soft Violet Floor Halo
      const cubeHalo = new THREE.Mesh(
        new THREE.PlaneGeometry(2.1, 2.1),
        new THREE.MeshBasicMaterial({
          map: violetGlowTex,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        })
      );
      cubeHalo.rotation.x = -Math.PI / 2;
      cubeHalo.position.y = 0.02;
      group.add(cubeHalo);

      // Inner Luminous Core
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0x9333ea,
        emissiveIntensity: 2.2
      });
      addRBox(group, 0.38, 0.38, 0.38, 0, 0.42, 0, coreMat, 0.05);

      // Outer Translucent Glowing Violet-Indigo Glass Cube
      const outerCubeMat = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x6d28d9,
        emissiveIntensity: 1.05,
        transparent: true,
        opacity: 0.82,
        roughness: 0.1,
        metalness: 0.15
      });
      biCubeMesh = addRBox(group, 0.64, 0.64, 0.64, 0, 0.42, 0, outerCubeMat, 0.06);

      // Sparkle Star Emblems on Front (+Z) and Right (+X) Faces
      const spMat = new THREE.MeshBasicMaterial({
        map: sparkleTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const spFront = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), spMat);
      spFront.position.set(0, 0.42, 0.33);
      const spRight = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), spMat);
      spRight.rotation.y = Math.PI / 2;
      spRight.position.set(0.33, 0.42, 0);
      group.add(spFront, spRight);

      const biLight = new THREE.PointLight(0xa855f7, 2.8, 3.8);
      biLight.position.set(0, 0.75, 0);
      group.add(biLight);
    }

    group.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.poleId = pole.id;
        raycastMeshes.push(obj);
      }
    });

    campusGroup.add(group);
    buildingGroups.set(pole.id, group);

    // Floating HTML Pill Badge + Compact Description Popup
    if (labelsLayer) {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'nexere-label-pin';
      pin.dataset.poleId = pole.id;
      pin.style.setProperty('--pin-accent', pole.accentHex);
      pin.innerHTML = `<span class="nexere-label-pill"><span class="nexere-label-dot" style="background:${pole.accentHex};box-shadow:0 0 8px ${pole.accentHex};"></span><span class="nexere-label-text" data-pin-short>${t(pole.shortName)}</span></span><span class="nexere-label-popup"><span class="nexere-popup-head"><span class="nexere-label-dot" style="background:${pole.accentHex};box-shadow:0 0 8px ${pole.accentHex};"></span><strong class="nexere-popup-name" data-pin-name>Nexére ${t(pole.brandSuffix)}</strong><span class="nexere-popup-sep" aria-hidden="true">|</span><span class="nexere-popup-tag" data-pin-tag>${t(pole.tagline)}</span><span class="nexere-popup-close" role="button" tabindex="0" data-pin-close aria-label="Fermer">×</span></span><p class="nexere-popup-desc" data-pin-desc>${t(pole.desc)}</p></span><span class="nexere-label-stem" aria-hidden="true"></span>`;
      const closeBtn = pin.querySelector('[data-pin-close]');
      closeBtn?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        selectPole(null);
      });
      closeBtn?.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          selectPole(null);
        }
      });
      pin.addEventListener('click', (ev) => {
        ev.stopPropagation();
        selectPole(pole.id);
      });
      labelsLayer.appendChild(pin);
      labelEntries.push({
        pole,
        pin,
        anchor: new THREE.Vector3(pole.pos[0], pole.anchorY, pole.pos[2])
      });
    }
  });

  // -------------------------------------------------------------------------
  // 4. Perimeter Connector Bollards (Bornes) & 16 Architectural Maquette Trees
  // -------------------------------------------------------------------------
  const bollardMat = MAT.wallLight();
  const bollardGlow = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x2dd4bf, emissiveIntensity: 1.5 });
  [
    [-4.12, 2.55],
    [-0.35, 3.85],
    [2.55, 3.85],
    [4.22, -1.95]
  ].forEach(([bx, bz]) => {
    const b = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.48, 0.28, 2, 0.03), bollardMat);
    b.position.set(bx, 0.28, bz);
    b.castShadow = true;
    b.receiveShadow = true;
    const topCap = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.04, 0.3, 2, 0.01), bollardGlow);
    topCap.position.set(bx, 0.53, bz);
    campusGroup.add(b, topCap);
  });

  const treeCrownA = new THREE.MeshStandardMaterial({ color: 0x455e53, roughness: 0.88, metalness: 0.04 });
  const treeCrownB = new THREE.MeshStandardMaterial({ color: 0x384f46, roughness: 0.9, metalness: 0.04 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x232b33, roughness: 0.9 });

  const TREES = [
    [-4.12, -0.15, 0.23], [-4.05, 0.42, 0.18],
    [-2.35, 2.58, 0.25], [-1.92, 2.95, 0.21], [-1.45, 3.25, 0.24],
    [-0.45, 3.25, 0.24], [-0.08, 3.45, 0.19],
    [2.52, 2.75, 0.22], [2.95, 2.38, 0.18],
    [2.05, -2.55, 0.25], [2.58, -2.25, 0.21], [3.12, -1.92, 0.24],
    [-0.85, -2.95, 0.22], [-3.95, -2.85, 0.24],
    [0.02, 1.38, 0.18], [1.42, 1.55, 0.2]
  ];
  TREES.forEach(([tx, tz, rad], idx) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.26, 8), trunkMat);
    trunk.position.set(tx, 0.18, tz);
    trunk.castShadow = true;
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(rad, 16, 14),
      idx % 2 === 0 ? treeCrownA : treeCrownB
    );
    crown.position.set(tx, 0.32 + rad * 0.72, tz);
    crown.castShadow = true;
    crown.receiveShadow = true;
    campusGroup.add(trunk, crown);
  });

  // -------------------------------------------------------------------------
  // 5. Rounded-Corner 3D Ribbon Data Conduits & Glowing Comet Packets
  // -------------------------------------------------------------------------
  const trackBedMat = new THREE.MeshStandardMaterial({ color: 0x1d2630, roughness: 0.9 });
  const conduitGroups = new Map();
  const packets = [];

  const ROUTES = [
    {
      poleId: 'inventaire',
      color: 0xf472b6,
      pts: [[-1.62, 0.055, -1.15], [-1.02, 0.055, -1.15], [-1.02, 0.055, -0.05], [0.65, 0.055, -0.05], [0.65, 0.055, -0.48]]
    },
    {
      poleId: 'lims',
      color: 0x38bdf8,
      pts: [[-1.52, 0.055, 0.72], [-0.68, 0.055, 0.72], [-0.68, 0.055, 0.48], [0.22, 0.055, 0.48]]
    },
    {
      poleId: 'ventes',
      color: 0xfb923c,
      pts: [[-0.06, 0.055, 1.52], [0.42, 0.055, 1.52], [0.42, 0.055, 1.05]]
    },
    {
      poleId: 'hrm',
      color: 0x34d399,
      pts: [[0.88, 0.055, 2.02], [0.88, 0.055, 1.05]]
    },
    {
      poleId: 'gmao',
      color: 0xfbbf24,
      pts: [[1.62, 0.055, 0.65], [1.06, 0.055, 0.65]]
    },
    {
      poleId: 'bi',
      color: 0xa855f7,
      pts: [[0.65, 0.055, 0.24], [0.65, 0.055, -0.48]]
    },
    // Outer perimeter data bus linking HRM+, GMAO & bollards (like Qalyza front-right turquoise track!)
    {
      poleId: 'hrm',
      color: 0x2dd4bf,
      pts: [[-0.35, 0.055, 3.85], [2.55, 0.055, 3.85], [4.12, 0.055, 3.85], [4.12, 0.055, 1.45], [3.62, 0.055, 1.45]]
    }
  ];

  ROUTES.forEach((route, rIdx) => {
    const vecs = route.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const curve = buildRoundedPath(vecs, 0.26);

    const routeGrp = new THREE.Group();
    const bedMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.048, 6, false), trackBedMat);
    bedMesh.scale.y = 0.25;
    routeGrp.add(bedMesh);

    const tubeMat = new THREE.MeshStandardMaterial({
      color: route.color,
      emissive: route.color,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85
    });
    const tubeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.022, 6, false), tubeMat);
    tubeMesh.position.y = 0.008;
    routeGrp.add(tubeMesh);

    campusGroup.add(routeGrp);
    if (!conduitGroups.has(route.poleId)) conduitGroups.set(route.poleId, []);
    conduitGroups.get(route.poleId).push(tubeMat);

    // 2 Comet Data Packets per Route (Head + 3 Trailing Tail Spheres + Additive Halo)
    for (let pIdx = 0; pIdx < 2; pIdx += 1) {
      const cometNodes = [];
      [0.055, 0.042, 0.03, 0.02].forEach((rad, tIdx) => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(rad, 8, 8),
          new THREE.MeshBasicMaterial({
            color: tIdx === 0 ? 0xffffff : route.color,
            transparent: true,
            opacity: 1 - tIdx * 0.22
          })
        );
        campusGroup.add(m);
        cometNodes.push(m);
      });

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: cyanGlowTex,
          color: route.color,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      halo.scale.set(0.36, 0.36, 1);
      campusGroup.add(halo);

      packets.push({
        poleId: route.poleId,
        curve,
        cometNodes,
        halo,
        offset: (rIdx * 0.17 + pIdx * 0.5) % 1,
        speed: 0.16 + (rIdx % 3) * 0.03,
        reverse: pIdx === 1
      });
    }
  });

  // -------------------------------------------------------------------------
  // 6. Focus / Detail Card Tour & Orbit Controls
  // -------------------------------------------------------------------------
  let selectedId = null;
  let orbitAngle = 0;
  let targetOrbitAngle = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartAngle = 0;
  let dragMoved = false;

  const refreshPinTexts = () => {
    labelEntries.forEach(({ pole, pin }) => {
      const shortEl = pin.querySelector('[data-pin-short]');
      const nameEl = pin.querySelector('[data-pin-name]');
      const tagEl = pin.querySelector('[data-pin-tag]');
      const descEl = pin.querySelector('[data-pin-desc]');
      if (shortEl) shortEl.textContent = t(pole.shortName);
      if (nameEl) nameEl.textContent = `Nexére ${t(pole.brandSuffix)}`;
      if (tagEl) tagEl.textContent = t(pole.tagline);
      if (descEl) descEl.textContent = t(pole.desc);
    });
  };

  const applyCameraTargetForState = () => {
    targetLookAt.copy(getOverviewTarget());
    targetZoom = 1.0;
  };

  function selectPole(poleId) {
    if (!poleId || selectedId === poleId) {
      selectedId = null;
    } else {
      selectedId = poleId;
    }
    applyCameraTargetForState();

    poleBtns.forEach((btn) => {
      const active = btn.dataset.nexerePole === selectedId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    root.classList.toggle('has-selection', Boolean(selectedId));
    sectionEl?.classList.toggle('has-selection', Boolean(selectedId));

    buildingGroups.forEach((grp, id) => {
      const dimmed = selectedId !== null && id !== selectedId;
      grp.traverse((obj) => {
        if (obj.isMesh && obj.material && 'opacity' in obj.material) {
          if (obj === biCubeMesh) {
            obj.material.opacity = dimmed ? 0.25 : 0.82;
          } else if (obj.material.opacity < 0.4 && !dimmed && obj.material.transparent) {
            obj.material.opacity = 1;
            obj.material.transparent = false;
          } else if (dimmed && !obj.material.transparent) {
            obj.material.transparent = true;
            obj.material.opacity = 0.28;
          }
        }
      });
    });

    conduitGroups.forEach((mats, id) => {
      const active = selectedId === null || id === selectedId || selectedId === 'qualite';
      mats.forEach((m) => {
        m.opacity = active ? 0.9 : 0.16;
        m.emissiveIntensity = active ? 1.45 : 0.3;
      });
    });

    startLoop();
  }

  poleBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectPole(btn.dataset.nexerePole));
  });

  browseBtn?.addEventListener('click', () => {
    selectPole(selectedId ? POLES[(POLES.findIndex((p) => p.id === selectedId) + 1) % POLES.length].id : 'qualite');
  });

  window.addEventListener('softneer:langchange', () => {
    refreshPinTexts();
    applyCameraTargetForState();
    startLoop();
  });

  // Pointer Drag-to-Orbit & Raycast Click / Hover
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartAngle = targetOrbitAngle;
    root.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) dragMoved = true;
      targetOrbitAngle = Math.max(-0.46, Math.min(0.46, dragStartAngle + dx * 0.0042));
      startLoop();
      return;
    }

    const rect = canvas.getBoundingClientRect();
    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(raycastMeshes, false);
      canvas.style.cursor = hits.length > 0 ? 'pointer' : '';
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    root.classList.remove('is-dragging');
    if (dragMoved) return;

    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(raycastMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.poleId) {
      selectPole(hits[0].object.userData.poleId);
    } else if (selectedId !== null) {
      selectPole(null);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selectedId !== null) {
      selectPole(null);
    }
  });

  // Render Loop State (declared before ResizeObserver / updateCameraFrustum)
  let rafId = null;
  let isInView = true;
  let hasInitialFrustum = false;
  const clock = new THREE.Clock();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const projVec = new THREE.Vector3();

  // Responsive Orthographic Frustum
  const updateCameraFrustum = () => {
    const w = root.clientWidth || 860;
    const h = root.clientHeight || 540;
    const aspect = w / h;
    // Projected horizontal diamond span of 9.5x8.2 slab is ~12.5 units; guarantee >= 13.4 horizontal units on narrow screens
    const frustumH = Math.max(BASE_FRUSTUM, 13.4 / Math.max(0.45, aspect));
    const halfH = frustumH / 2;
    const halfW = halfH * aspect;
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.zoom = currentZoom;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    applyCameraTargetForState();
    if (!hasInitialFrustum || selectedId === null) {
      currentLookAt.copy(targetLookAt);
      hasInitialFrustum = true;
    }
    startLoop();
  };

  const renderFrame = () => {
    const elapsed = clock.getElapsedTime();

    orbitAngle += (targetOrbitAngle - orbitAngle) * 0.09;
    campusGroup.rotation.y = orbitAngle;

    currentLookAt.lerp(targetLookAt, 0.09);
    currentZoom += (targetZoom - currentZoom) * 0.09;

    camera.position.copy(currentLookAt).add(ISO_OFFSET);
    camera.lookAt(currentLookAt);
    if (Math.abs(camera.zoom - currentZoom) > 0.0005) {
      camera.zoom = currentZoom;
      camera.updateProjectionMatrix();
    }

    if (!prefersReducedMotion) {
      if (towerEmblem) {
        towerEmblem.rotation.y = Math.PI / 4 + Math.sin(elapsed * 0.9) * 0.25;
      }

      animatedBeacons.forEach((b) => {
        const wave = b.pulse
          ? 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * 4.2 + b.phase), 2)
          : 0.62 + 0.38 * Math.sin(elapsed * 2.1 + b.phase);
        b.sprite.material.opacity = wave * 0.85;
      });

      packets.forEach((pkt) => {
        const active = selectedId === null || pkt.poleId === selectedId || selectedId === 'qualite';
        const rawT = (elapsed * pkt.speed + pkt.offset) % 1;
        pkt.cometNodes.forEach((node, nIdx) => {
          node.visible = active;
          if (!active) return;
          let nt = rawT - nIdx * 0.022;
          if (nt < 0) nt += 1;
          const u = pkt.reverse ? 1 - nt : nt;
          pkt.curve.getPointAt(u, node.position);
          node.position.y += 0.015;
        });
        pkt.halo.visible = active;
        if (active) {
          pkt.halo.position.copy(pkt.cometNodes[0].position);
        }
      });
    }

    renderer.render(scene, camera);

    // Project 3D Rooftop Anchors to 2D Floating HTML Pill Pins
    const w = root.clientWidth || 860;
    const h = root.clientHeight || 540;
    labelEntries.forEach(({ pole, pin, anchor }) => {
      projVec.copy(anchor).applyAxisAngle(upAxis, orbitAngle).project(camera);
      let x = (projVec.x * 0.5 + 0.5) * w;
      let y = (-projVec.y * 0.5 + 0.5) * h;
      const isSelected = selectedId === pole.id;
      const isDimmed = selectedId !== null && !isSelected;

      if (isSelected) {
        if (w <= 640) {
          x = w / 2;
          y = 12;
          pin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 0)`;
        } else {
          const pinH = pin.offsetHeight || 130;
          x = Math.max(185, Math.min(w - 185, x));
          y = Math.max(128 + pinH, y);
          pin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
        }
      } else {
        pin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }

      pin.classList.toggle('is-active', isSelected);
      pin.classList.toggle('is-dimmed', isDimmed);
    });

    const stillSettling =
      Math.abs(targetOrbitAngle - orbitAngle) > 0.001 ||
      Math.abs(targetZoom - currentZoom) > 0.002 ||
      currentLookAt.distanceTo(targetLookAt) > 0.003;

    if (isInView && !document.hidden && (!prefersReducedMotion || stillSettling)) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  };

  function startLoop() {
    if (rafId === null && isInView && !document.hidden) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          if (isInView) startLoop();
        });
      },
      { threshold: 0.05 }
    ).observe(root);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isInView) startLoop();
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(updateCameraFrustum).observe(root);
  } else {
    window.addEventListener('resize', updateCameraFrustum);
  }
  updateCameraFrustum();
  renderFrame();
}
