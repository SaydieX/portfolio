import * as THREE from 'three';

const canvas = document.getElementById('three-canvas');
if (canvas) {
  initScene(canvas);
}

function initScene(canvasEl) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    // Graceful skip if WebGL is unavailable
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    36,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 12);

  // Warm studio drafting-desk lighting
  const hemi = new THREE.HemisphereLight(0xfff9ec, 0xcabca4, 1.35);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.0);
  keyLight.position.set(7, 9, 10);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.9);
  rimLight.position.set(-8, -3, 6);
  scene.add(rimLight);

  const accentLight = new THREE.PointLight(0xf4c430, 0.8, 22);
  accentLight.position.set(2, 2, 5);
  scene.add(accentLight);

  // Shared tactile materials
  const matYellow = new THREE.MeshStandardMaterial({
    color: 0xf4c430,
    roughness: 0.32,
    metalness: 0.08,
  });
  const matYellowDark = new THREE.MeshStandardMaterial({
    color: 0xdea617,
    roughness: 0.36,
    metalness: 0.08,
  });
  const matCedar = new THREE.MeshStandardMaterial({
    color: 0xd9a876,
    roughness: 0.78,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const matGraphite = new THREE.MeshStandardMaterial({
    color: 0x242421,
    roughness: 0.42,
    metalness: 0.35,
  });
  const matMetal = new THREE.MeshStandardMaterial({
    color: 0xc8cfd6,
    roughness: 0.25,
    metalness: 0.88,
  });
  const matBlade = new THREE.MeshStandardMaterial({
    color: 0xe2e7ec,
    roughness: 0.18,
    metalness: 0.95,
  });
  const matEraserPink = new THREE.MeshStandardMaterial({
    color: 0xe58391,
    roughness: 0.72,
    metalness: 0.02,
  });
  const matSleeve = new THREE.MeshStandardMaterial({
    color: 0x22211e,
    roughness: 0.62,
    metalness: 0.08,
  });

  // =========================================================
  // 1. #2 YELLOW HEXAGONAL PENCIL (with unfolding barrel slats!)
  // =========================================================
  const pencilGroup = new THREE.Group();
  const barrelLength = 4.6;
  const radius = 0.28;

  // Inner cedar & graphite core revealed when pencil unfolds
  const innerCore = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.76, radius * 0.76, barrelLength * 0.98, 6),
    matCedar
  );
  pencilGroup.add(innerCore);

  const innerGraphite = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, barrelLength * 1.02, 12),
    matGraphite
  );
  pencilGroup.add(innerGraphite);

  // 6 individual yellow outer slats that unfold radially on scroll
  const hexSlats = [];
  const slatWidth = radius * 1.15;
  const slatThickness = 0.075;
  const slatGeo = new THREE.BoxGeometry(slatWidth, barrelLength, slatThickness);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.y = angle;

    const slat = new THREE.Mesh(slatGeo, i % 2 === 0 ? matYellow : matYellowDark);
    slat.position.z = radius * 0.86;
    pivot.add(slat);
    pencilGroup.add(pivot);

    hexSlats.push({ pivot, slat, baseZ: radius * 0.86, index: i });
  }

  // Sharpened cedar wood cone (bottom tip)
  const tipGroup = new THREE.Group();
  tipGroup.position.y = -barrelLength / 2;

  const woodCone = new THREE.Mesh(
    new THREE.ConeGeometry(radius * 0.95, 0.92, 18),
    matCedar
  );
  woodCone.rotation.x = Math.PI;
  woodCone.position.y = -0.46;
  tipGroup.add(woodCone);

  const leadCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.28, 16),
    matGraphite
  );
  leadCone.rotation.x = Math.PI;
  leadCone.position.y = -0.84;
  tipGroup.add(leadCone);
  pencilGroup.add(tipGroup);

  // Ferrule & tail eraser (top end)
  const tailGroup = new THREE.Group();
  tailGroup.position.y = barrelLength / 2;

  const ferrule = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 0.96, 0.56, 24),
    matMetal
  );
  ferrule.position.y = 0.28;
  tailGroup.add(ferrule);

  // Embossed crimp rings on ferrule
  for (let r = 0; r < 3; r++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.97, 0.018, 8, 28),
      matBlade
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.14 + r * 0.14;
    tailGroup.add(ring);
  }

  // Pink rubber eraser cap
  const capEraser = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.88, radius * 0.9, 0.42, 24),
    matEraserPink
  );
  capEraser.position.y = 0.72;
  tailGroup.add(capEraser);

  const capDome = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.88, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    matEraserPink
  );
  capDome.position.y = 0.92;
  tailGroup.add(capDome);

  pencilGroup.add(tailGroup);
  scene.add(pencilGroup);

  // =========================================================
  // 2. METALLIC WEDGE PENCIL SHARPENER
  // =========================================================
  const sharpenerGroup = new THREE.Group();

  const sBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.68, 0.76), matMetal);
  sharpenerGroup.add(sBody);

  // Dark conical funnel hole on side
  const sHole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.12, 0.18, 20),
    matGraphite
  );
  sHole.rotation.z = Math.PI / 2;
  sHole.position.set(0.56, 0, 0);
  sharpenerGroup.add(sHole);

  // Angled steel blade on top face
  const sBlade = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.24), matBlade);
  sBlade.position.set(0.02, 0.36, 0);
  sBlade.rotation.y = 0.18;
  sharpenerGroup.add(sBlade);

  // Tiny screw head
  const sScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), matGraphite);
  sScrew.position.set(-0.08, 0.38, 0.01);
  sharpenerGroup.add(sScrew);

  scene.add(sharpenerGroup);

  // =========================================================
  // 3. CURLED PENCIL PEEL / SHAVINGS (helical wood ribbon + shards)
  // =========================================================
  const peelGroup = new THREE.Group();

  function createHelicalRibbon(turns, innerR, outerR, heightDrop, segments = 90) {
    const positions = [];
    const indices = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * turns * Math.PI * 2;
      const rIn = innerR * (1 + t * 0.45);
      const rOut = outerR * (1 + t * 0.55) + Math.sin(t * 28) * 0.03;
      const y = -t * heightDrop;

      positions.push(
        Math.cos(angle) * rIn,
        y,
        Math.sin(angle) * rIn,
        Math.cos(angle) * rOut,
        y - 0.04,
        Math.sin(angle) * rOut
      );

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  const heroPeelWood = new THREE.Mesh(
    createHelicalRibbon(2.4, 0.24, 0.72, 1.35, 96),
    matCedar
  );
  peelGroup.add(heroPeelWood);

  // Yellow painted rim ribbon around outer edge of peel
  const heroPeelRim = new THREE.Mesh(
    createHelicalRibbon(2.4, 0.67, 0.78, 1.35, 96),
    matYellow
  );
  peelGroup.add(heroPeelRim);

  // Smaller floating wood curls
  const floatingShavings = [];
  const shardGeo = createHelicalRibbon(0.65, 0.1, 0.34, 0.22, 24);
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const m = new THREE.Mesh(shardGeo, i % 2 === 0 ? matCedar : matYellow);
    g.add(m);
    const scale = 0.55 + Math.random() * 0.55;
    g.scale.setScalar(scale);

    const meta = {
      mesh: g,
      baseX: (Math.random() - 0.5) * 9.5,
      baseY: (Math.random() - 0.5) * 4.5,
      baseZ: -1.5 + Math.random() * 2.2,
      speed: 0.4 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    };
    peelGroup.add(g);
    floatingShavings.push(meta);
  }
  scene.add(peelGroup);

  // =========================================================
  // 4. CLASSIC DUAL-TONE ERASER + TUMBLING CRUMBS
  // =========================================================
  const eraserGroup = new THREE.Group();

  const eraserBody = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.48, 0.38), matEraserPink);
  eraserGroup.add(eraserBody);

  const eraserSleeve = new THREE.Mesh(new THREE.BoxGeometry(1.09, 0.68, 0.42), matSleeve);
  eraserSleeve.position.y = -0.44;
  eraserGroup.add(eraserSleeve);

  const eraserStripe = new THREE.Mesh(new THREE.BoxGeometry(1.11, 0.12, 0.44), matYellow);
  eraserStripe.position.y = -0.14;
  eraserGroup.add(eraserStripe);

  scene.add(eraserGroup);

  // Small tumbling eraser crumbs
  const crumbsGroup = new THREE.Group();
  const crumbGeo = new THREE.DodecahedronGeometry(0.065, 0);
  const crumbs = [];
  for (let i = 0; i < 16; i++) {
    const m = new THREE.Mesh(crumbGeo, i % 3 === 0 ? matGraphite : matEraserPink);
    m.scale.set(
      0.8 + Math.random() * 0.9,
      0.5 + Math.random() * 0.6,
      0.7 + Math.random() * 0.8
    );
    crumbsGroup.add(m);
    crumbs.push({
      mesh: m,
      x: (Math.random() - 0.5) * 6.5,
      y: (Math.random() - 0.5) * 3.2,
      z: (Math.random() - 0.5) * 1.8,
      phase: Math.random() * Math.PI * 2,
    });
  }
  scene.add(crumbsGroup);

  // Pointer & scroll state
  let targetScroll = 0;
  let smoothScroll = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;

  function updateScrollTarget() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateScrollTarget();
  });

  updateScrollTarget();

  // Helpers
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = prefersReduced ? 0 : clock.getElapsedTime();

    smoothScroll = lerp(smoothScroll, targetScroll, 0.085);
    smoothPointerX = lerp(smoothPointerX, pointerX, 0.06);
    smoothPointerY = lerp(smoothPointerY, pointerY, 0.06);

    const s = smoothScroll;
    const isNarrow = window.innerWidth < 900;
    const scaleMult = isNarrow ? 0.68 : 1.0;

    // Zone weights
    const wSharpen = smoothstep(0.08, 0.24, s) * (1 - smoothstep(0.36, 0.5, s));
    const wUnfold = smoothstep(0.34, 0.48, s) * (1 - smoothstep(0.64, 0.78, s));
    const wErase = smoothstep(0.58, 0.72, s) * (1 - smoothstep(0.84, 0.96, s));
    const wContact = smoothstep(0.84, 0.98, s);

    // ---------------------------------------------------------
    // PENCIL CHOREOGRAPHY
    // Hero: standing diagonally next to portrait on right
    // Sharpen: dives into sharpener & spins
    // Unfold: sweeps horizontally & unfolds hexagonal barrel slats
    // Erase/Contact: gracefully frames bottom-right margin
    // ---------------------------------------------------------
    let pX = isNarrow ? 1.5 : 2.15;
    let pY = isNarrow ? -0.6 : 0.15;
    let pZ = 0.6;
    let pRotX = 0.12;
    let pRotY = -0.35 + t * 0.18;
    let pRotZ = -0.44;

    // Transition to Sharpen
    pX = lerp(pX, isNarrow ? 1.8 : 4.2, smoothstep(0.08, 0.26, s));
    pY = lerp(pY, -0.35, smoothstep(0.08, 0.26, s));
    pRotZ = lerp(pRotZ, -1.05, smoothstep(0.08, 0.26, s));
    pRotY += wSharpen * 3.8;

    // Transition to Unfold (horizontal timeline playhead)
    pX = lerp(pX, lerp(-2.6, 2.8, smoothstep(0.35, 0.62, s)), smoothstep(0.32, 0.44, s));
    pY = lerp(pY, -2.1, smoothstep(0.32, 0.46, s));
    pZ = lerp(pZ, -0.3, smoothstep(0.32, 0.46, s));
    pRotZ = lerp(pRotZ, -Math.PI / 2, smoothstep(0.32, 0.46, s));
    pRotX = lerp(pRotX, 0.45, smoothstep(0.32, 0.46, s));

    // Transition to Contact (rested diagonally bottom-right)
    pX = lerp(pX, isNarrow ? 1.6 : 4.3, wContact);
    pY = lerp(pY, -1.65, wContact);
    pRotZ = lerp(pRotZ, -0.78, wContact);

    pencilGroup.position.set(
      pX + smoothPointerX * 0.18,
      pY + Math.sin(t * 1.1) * 0.08 + smoothPointerY * 0.14,
      pZ
    );
    pencilGroup.rotation.set(pRotX + smoothPointerY * 0.08, pRotY + smoothPointerX * 0.18, pRotZ);
    pencilGroup.scale.setScalar(scaleMult);

    // Unfold the 6 yellow slats smoothly during Work section!
    const unfoldAmt = wUnfold * 0.42;
    hexSlats.forEach(({ pivot, slat, baseZ, index }) => {
      slat.position.z = baseZ + unfoldAmt;
      slat.rotation.y = unfoldAmt * (index % 2 === 0 ? 0.35 : -0.35);
      slat.position.y = unfoldAmt * (index % 2 === 0 ? 0.28 : -0.28);
    });

    // ---------------------------------------------------------
    // SHARPENER CHOREOGRAPHY
    // ---------------------------------------------------------
    const sharpX = isNarrow ? 2.1 : 4.8;
    const sharpY = lerp(-4.5, -1.25, wSharpen) - smoothstep(0.45, 0.65, s) * 3.5;
    sharpenerGroup.position.set(sharpX, sharpY + Math.sin(t * 0.9) * 0.06, 0.4);
    sharpenerGroup.rotation.set(0.35, -0.75 + wSharpen * 0.45 + smoothPointerX * 0.15, -0.15);
    sharpenerGroup.scale.setScalar((0.75 + wSharpen * 0.35) * scaleMult);
    sharpenerGroup.visible = s > 0.05 && s < 0.66;

    // ---------------------------------------------------------
    // PENCIL PEEL & FALLING SHAVINGS
    // ---------------------------------------------------------
    const peelProgress = smoothstep(0.1, 0.42, s);
    peelGroup.visible = s > 0.06 && s < 0.68;
    heroPeelWood.position.set(isNarrow ? 1.2 : 3.7, -0.8 - peelProgress * 2.8, 0.2);
    heroPeelRim.position.copy(heroPeelWood.position);
    heroPeelWood.rotation.set(0.3 + peelProgress * 1.4, t * 0.35 + peelProgress * 5.2, 0.25);
    heroPeelRim.rotation.copy(heroPeelWood.rotation);
    const peelScale = (0.35 + Math.sin(peelProgress * Math.PI) * 0.85) * scaleMult;
    heroPeelWood.scale.setScalar(Math.max(0.01, peelScale));
    heroPeelRim.scale.copy(heroPeelWood.scale);

    floatingShavings.forEach((sh) => {
      sh.mesh.position.set(
        sh.baseX + Math.sin(t * sh.speed + sh.phase) * 0.35,
        sh.baseY - (peelProgress * 3.4 - 1.2) + Math.cos(t * sh.speed * 0.8 + sh.phase) * 0.25,
        sh.baseZ
      );
      sh.mesh.rotation.set(t * 0.4 * sh.speed + sh.phase, t * 0.5 + sh.phase, peelProgress * 2.0);
    });

    // ---------------------------------------------------------
    // ERASER & CRUMBS (Sweeps across during Scripts section!)
    // ---------------------------------------------------------
    eraserGroup.visible = s > 0.48;
    const eSweep = smoothstep(0.56, 0.82, s);
    const eX = lerp(-5.5, 4.9, eSweep);
    const eY = lerp(0.8, -0.9, wErase) + Math.sin(t * 1.4) * 0.12 - wContact * 0.8;
    eraserGroup.position.set(eX + smoothPointerX * 0.12, eY, 0.8);
    eraserGroup.rotation.set(
      0.28 + Math.sin(eSweep * Math.PI) * 0.35,
      -0.4 + eSweep * 0.75 + smoothPointerX * 0.2,
      -0.28 + Math.cos(t * 1.2) * 0.08
    );
    eraserGroup.scale.setScalar((0.72 + wErase * 0.42) * scaleMult);

    crumbsGroup.visible = wErase > 0.05;
    crumbs.forEach((c) => {
      c.mesh.position.set(
        c.x + Math.sin(t * 0.7 + c.phase) * 0.25,
        c.y - eSweep * 1.4 + Math.cos(t * 0.9 + c.phase) * 0.18,
        c.z
      );
      c.mesh.rotation.set(t * 0.9 + c.phase, t * 0.7, c.phase);
      c.mesh.scale.setScalar(wErase * scaleMult);
    });

    renderer.render(scene, camera);
  }

  animate();
}
