import * as THREE from "three";

export interface HeroSceneOptions {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  onReady?: () => void;
  onFallback?: () => void;
  onInteract?: (interactions: number) => void;
  triggerBoostRef?: { trigger: () => void } | null;
}

interface CharacterConfig {
  id: string;
  shirtColor: number;
  pantsColor: number;
  skinColor: number;
  hairColor: number;
  mode: "walk" | "type" | "chat";
  waypoints?: THREE.Vector2[];
  position?: THREE.Vector2;
  facing?: number;
  speed?: number;
  hasGem?: boolean;
  gemColor?: number;
}

interface AnimatedCharacter {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  head: THREE.Object3D;
  gem?: THREE.Mesh;
  config: CharacterConfig;
  waypointIndex: number;
  pauseTimer: number;
  walkPhase: number;
  hopVelocity: number;
  hopHeight: number;
  spinBoost: number;
}

interface Particle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
}

/**
 * Mounts an interactive, gamified 3D people-simulation diorama using Three.js.
 * Features walking, coding, and collaborating characters, click/keyboard XP reactions,
 * and live Light/Dark theme adaptation.
 */
export function mountHeroScene({
  container,
  canvas,
  onReady,
  onFallback,
  onInteract,
  triggerBoostRef,
}: HeroSceneOptions): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    onFallback?.();
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(5.4, 4.7, 5.8);
  camera.lookAt(0, 0.45, 0);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.8);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.55);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  const d = 4.2;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const lampLight = new THREE.PointLight(0xfbbf24, 1.2, 5.5);
  lampLight.position.set(-1.7, 1.85, -1.35);
  scene.add(lampLight);

  // Root diorama group (tilts gently with pointer)
  const diorama = new THREE.Group();
  scene.add(diorama);

  // Platform base
  const baseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
      metalness: 0.1,
    }),
  );
  const deckMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x263348,
      roughness: 0.8,
      metalness: 0.05,
    }),
  );
  const pathMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.75,
    }),
  );
  const accentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.4,
    }),
  );

  const baseMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.2, 0.38, 5.2)), baseMat);
  baseMesh.position.y = -0.22;
  baseMesh.receiveShadow = true;
  diorama.add(baseMesh);

  const deckMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.9, 0.08, 4.9)), deckMat);
  deckMesh.position.y = -0.01;
  deckMesh.receiveShadow = true;
  diorama.add(deckMesh);

  // Cross walkways
  const pathX = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.5, 0.025, 0.88)), pathMat);
  pathX.position.y = 0.035;
  pathX.receiveShadow = true;
  diorama.add(pathX);

  const pathZ = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.88, 0.025, 4.5)), pathMat);
  pathZ.position.y = 0.035;
  pathZ.receiveShadow = true;
  diorama.add(pathZ);

  // Central hub plaza pad
  const hubPad = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.75, 0.8, 0.04, 24)),
    pathMat,
  );
  hubPad.position.y = 0.04;
  hubPad.receiveShadow = true;
  diorama.add(hubPad);

  // Central floating holographic code/data totem
  const totemBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.24, 0.3, 0.28, 12)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5, roughness: 0.35 })),
  );
  totemBase.position.y = 0.18;
  totemBase.castShadow = true;
  totemBase.receiveShadow = true;
  diorama.add(totemBase);

  const totemCore = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.24, 0)),
    accentMat,
  );
  totemCore.position.y = 0.68;
  totemCore.castShadow = true;
  diorama.add(totemCore);

  // Workstation desk & glowing monitor (for coder character)
  const deskGroup = new THREE.Group();
  deskGroup.position.set(1.45, 0.03, -1.35);
  deskGroup.rotation.y = -Math.PI * 0.25;
  diorama.add(deskGroup);

  const woodMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.7 }));
  const deskTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.9, 0.06, 0.52)), woodMat);
  deskTop.position.y = 0.44;
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  const legGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.44, 0.06));
  [
    [-0.38, 0.22, -0.2],
    [0.38, 0.22, -0.2],
    [-0.38, 0.22, 0.2],
    [0.38, 0.22, 0.2],
  ].forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(legGeo, baseMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    deskGroup.add(leg);
  });

  const monitorStand = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.08, 0.14, 0.06)),
    baseMat,
  );
  monitorStand.position.set(0, 0.53, -0.1);
  deskGroup.add(monitorStand);

  const monitorFrame = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.46, 0.28, 0.04)),
    baseMat,
  );
  monitorFrame.position.set(0, 0.68, -0.1);
  monitorFrame.castShadow = true;
  deskGroup.add(monitorFrame);

  const screenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
  );
  const monitorScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.4, 0.22)),
    screenMat,
  );
  monitorScreen.position.set(0, 0.68, -0.078);
  deskGroup.add(monitorScreen);

  // Street lamp
  const lampGroup = new THREE.Group();
  lampGroup.position.set(-1.7, 0.03, -1.35);
  diorama.add(lampGroup);

  const lampPole = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.04, 0.055, 1.75, 10)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 })),
  );
  lampPole.position.y = 0.875;
  lampPole.castShadow = true;
  lampGroup.add(lampPole);

  const lampBulbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    }),
  );
  const lampHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.13, 12, 12)), lampBulbMat);
  lampHead.position.y = 1.78;
  lampGroup.add(lampHead);

  // Stylized low-poly trees / planters
  const trunkMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }));
  const leafMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.75 }));
  const leafAltMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.75 }));

  const addTree = (x: number, z: number, scale = 1, alt = false) => {
    const tree = new THREE.Group();
    tree.position.set(x, 0.03, z);
    tree.scale.setScalar(scale);

    const trunk = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.08, 0.42, 8)), trunkMat);
    trunk.position.y = 0.21;
    trunk.castShadow = true;
    tree.add(trunk);

    const crown1 = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.32, 0.56, 7)),
      alt ? leafAltMat : leafMat,
    );
    crown1.position.y = 0.62;
    crown1.castShadow = true;
    tree.add(crown1);

    const crown2 = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.24, 0.44, 7)),
      alt ? leafMat : leafAltMat,
    );
    crown2.position.y = 0.9;
    crown2.castShadow = true;
    tree.add(crown2);

    diorama.add(tree);
  };

  addTree(-1.75, 1.65, 1.05, false);
  addTree(1.8, 1.6, 0.88, true);
  addTree(-1.85, -1.85, 0.8, true);

  // Helper to build a stylized low-poly character
  const buildCharacter = (config: CharacterConfig): AnimatedCharacter => {
    const root = new THREE.Group();
    root.userData.characterId = config.id;

    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const shirtMat = trackMat(new THREE.MeshStandardMaterial({ color: config.shirtColor, roughness: 0.65 }));
    const pantsMat = trackMat(new THREE.MeshStandardMaterial({ color: config.pantsColor, roughness: 0.75 }));
    const skinMat = trackMat(new THREE.MeshStandardMaterial({ color: config.skinColor, roughness: 0.6 }));
    const hairMat = trackMat(new THREE.MeshStandardMaterial({ color: config.hairColor, roughness: 0.7 }));

    // Legs (pivoted at hip)
    const legGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.28, 0.11));
    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.08, 0.28, 0);
    const leftLegMesh = new THREE.Mesh(legGeo, pantsMat);
    leftLegMesh.position.y = -0.14;
    leftLegMesh.castShadow = true;
    leftLeg.add(leftLegMesh);
    bodyGroup.add(leftLeg);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.08, 0.28, 0);
    const rightLegMesh = new THREE.Mesh(legGeo, pantsMat);
    rightLegMesh.position.y = -0.14;
    rightLegMesh.castShadow = true;
    rightLeg.add(rightLegMesh);
    bodyGroup.add(rightLeg);

    // Torso
    const torso = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.34, 0.16)), shirtMat);
    torso.position.y = 0.45;
    torso.castShadow = true;
    bodyGroup.add(torso);

    // Arms (pivoted at shoulder)
    const armGeo = trackGeo(new THREE.BoxGeometry(0.09, 0.26, 0.09));
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.2, 0.59, 0);
    const leftArmMesh = new THREE.Mesh(armGeo, shirtMat);
    leftArmMesh.position.y = -0.11;
    leftArmMesh.castShadow = true;
    leftArm.add(leftArmMesh);
    bodyGroup.add(leftArm);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.2, 0.59, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, shirtMat);
    rightArmMesh.position.y = -0.11;
    rightArmMesh.castShadow = true;
    rightArm.add(rightArmMesh);
    bodyGroup.add(rightArm);

    // Head + hair
    const head = new THREE.Group();
    head.position.set(0, 0.74, 0);
    const headMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.22, 0.22)), skinMat);
    headMesh.castShadow = true;
    head.add(headMesh);

    const hairMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.08, 0.24)), hairMat);
    hairMesh.position.y = 0.1;
    head.add(hairMesh);
    bodyGroup.add(head);

    // Optional gamified XP / status gem floating above character
    let gem: THREE.Mesh | undefined;
    if (config.hasGem) {
      const gemMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: config.gemColor ?? 0x60a5fa,
          emissive: config.gemColor ?? 0x3b82f6,
          emissiveIntensity: 0.7,
          roughness: 0.2,
          metalness: 0.3,
        }),
      );
      gem = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.075, 0)), gemMat);
      gem.position.y = 1.08;
      bodyGroup.add(gem);
    }

    if (config.waypoints && config.waypoints.length > 0) {
      root.position.set(config.waypoints[0].x, 0.04, config.waypoints[0].y);
    } else if (config.position) {
      root.position.set(config.position.x, 0.04, config.position.y);
      root.rotation.y = config.facing ?? 0;
    }

    diorama.add(root);

    return {
      root,
      bodyGroup,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      head,
      gem,
      config,
      waypointIndex: 1,
      pauseTimer: 0,
      walkPhase: Math.random() * Math.PI * 2,
      hopVelocity: 0,
      hopHeight: 0,
      spinBoost: 0,
    };
  };

  const characterConfigs: CharacterConfig[] = [
    {
      id: "walker-1",
      shirtColor: 0x3b82f6,
      pantsColor: 0x1e293b,
      skinColor: 0xf1c27d,
      hairColor: 0x1f2937,
      mode: "walk",
      speed: 0.78,
      hasGem: true,
      gemColor: 0x38bdf8,
      waypoints: [
        new THREE.Vector2(-1.9, 0.18),
        new THREE.Vector2(-0.18, 0.18),
        new THREE.Vector2(-0.18, 1.9),
        new THREE.Vector2(0.18, 1.9),
        new THREE.Vector2(0.18, 0.18),
        new THREE.Vector2(1.9, 0.18),
        new THREE.Vector2(1.9, -0.18),
        new THREE.Vector2(-1.9, -0.18),
      ],
    },
    {
      id: "walker-2",
      shirtColor: 0x10b981,
      pantsColor: 0x334155,
      skinColor: 0xe0ac69,
      hairColor: 0x0f172a,
      mode: "walk",
      speed: 0.66,
      hasGem: false,
      waypoints: [
        new THREE.Vector2(0.18, -1.9),
        new THREE.Vector2(0.18, -0.2),
        new THREE.Vector2(1.85, -0.2),
        new THREE.Vector2(1.85, 0.2),
        new THREE.Vector2(0.18, 0.2),
        new THREE.Vector2(-0.18, -1.9),
      ],
    },
    {
      id: "walker-3",
      shirtColor: 0xf59e0b,
      pantsColor: 0x1e293b,
      skinColor: 0xc68642,
      hairColor: 0x1c1917,
      mode: "walk",
      speed: 0.72,
      hasGem: true,
      gemColor: 0xfbbf24,
      waypoints: [
        new THREE.Vector2(-0.22, 1.85),
        new THREE.Vector2(-0.22, -0.22),
        new THREE.Vector2(-1.85, -0.22),
        new THREE.Vector2(-1.85, 0.22),
        new THREE.Vector2(-0.22, 0.22),
      ],
    },
    {
      id: "coder",
      shirtColor: 0x6366f1,
      pantsColor: 0x0f172a,
      skinColor: 0xf1c27d,
      hairColor: 0x111827,
      mode: "type",
      position: new THREE.Vector2(1.16, -1.06),
      facing: Math.PI * 0.75,
      hasGem: true,
      gemColor: 0xa78bfa,
    },
    {
      id: "chat-a",
      shirtColor: 0xec4899,
      pantsColor: 0x334155,
      skinColor: 0xe0ac69,
      hairColor: 0x292524,
      mode: "chat",
      position: new THREE.Vector2(-1.05, 0.92),
      facing: Math.PI * 0.35,
      hasGem: false,
    },
    {
      id: "chat-b",
      shirtColor: 0x06b6d4,
      pantsColor: 0x1e293b,
      skinColor: 0xf1c27d,
      hairColor: 0x1e293b,
      mode: "chat",
      position: new THREE.Vector2(-0.68, 1.18),
      facing: -Math.PI * 0.65,
      hasGem: true,
      gemColor: 0x34d399,
    },
  ];

  const characters = characterConfigs.map(buildCharacter);

  // Floating XP / sparkle particles on interaction
  const particles: Particle[] = [];
  const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
  const particleColors = [0x38bdf8, 0xfbbf24, 0x34d399, 0xa78bfa];

  const spawnBurst = (worldOrigin: THREE.Vector3) => {
    for (let i = 0; i < 8; i++) {
      const mat = trackMat(
        new THREE.MeshBasicMaterial({
          color: particleColors[i % particleColors.length],
          transparent: true,
          opacity: 1,
        }),
      );
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.position.copy(worldOrigin);
      mesh.position.y += 0.9;
      diorama.add(mesh);

      const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 0.5 + Math.random() * 0.55;
      particles.push({
        mesh,
        velocity: new THREE.Vector3(Math.cos(angle) * speed, 1.3 + Math.random() * 0.6, Math.sin(angle) * speed),
        life: 0,
        maxLife: 0.75 + Math.random() * 0.25,
      });
    }
  };

  let interactionCount = 0;
  const triggerCharacterReaction = (char: AnimatedCharacter) => {
    char.hopVelocity = 3.2;
    char.spinBoost = Math.PI * 2;
    spawnBurst(char.root.position);
    interactionCount += 1;
    onInteract?.(interactionCount);
  };

  if (triggerBoostRef) {
    triggerBoostRef.trigger = () => {
      const randomChar = characters[Math.floor(Math.random() * characters.length)];
      if (randomChar) triggerCharacterReaction(randomChar);
    };
  }

  // Theme adaptation (Light / Dark)
  const applyTheme = (isDark: boolean) => {
    if (isDark) {
      baseMat.color.setHex(0x1e293b);
      deckMat.color.setHex(0x263348);
      pathMat.color.setHex(0x334155);
      ambientLight.intensity = 0.75;
      hemiLight.intensity = 0.5;
      keyLight.intensity = 1.65;
      lampLight.intensity = 1.45;
      lampBulbMat.emissiveIntensity = 1.35;
      screenMat.emissiveIntensity = 0.95;
    } else {
      baseMat.color.setHex(0xcbd5e1);
      deckMat.color.setHex(0xe2e8f0);
      pathMat.color.setHex(0x94a3b8);
      ambientLight.intensity = 1.05;
      hemiLight.intensity = 0.85;
      keyLight.intensity = 2.05;
      lampLight.intensity = 0.25;
      lampBulbMat.emissiveIntensity = 0.35;
      screenMat.emissiveIntensity = 0.65;
    }
  };

  applyTheme(document.documentElement.classList.contains("dark"));

  const handleThemeChange = (event: Event) => {
    const customEvent = event as CustomEvent<{ theme?: string }>;
    const isDark =
      customEvent.detail?.theme === "dark" ||
      document.documentElement.classList.contains("dark");
    applyTheme(isDark);
  };
  window.addEventListener("theme-change", handleThemeChange);

  // Resize handling
  const updateSize = () => {
    const { clientWidth, clientHeight } = container;
    if (clientWidth === 0 || clientHeight === 0) return;
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
  };
  updateSize();
  const resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(container);

  // Pointer tilt + raycast click interaction
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let isVisible = true;
  let rafId = 0;
  let disposed = false;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const handlePointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    targetTiltY = nx * 0.28;
    targetTiltX = ny * 0.14;
  };

  const handlePointerLeave = () => {
    targetTiltX = 0;
    targetTiltY = 0;
  };

  const handleClick = (event: MouseEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(diorama.children, true);
    for (const hit of hits) {
      let obj: THREE.Object3D | null = hit.object;
      while (obj && !obj.userData.characterId) {
        obj = obj.parent;
      }
      if (obj?.userData.characterId) {
        const found = characters.find((c) => c.root.userData.characterId === obj?.userData.characterId);
        if (found) {
          triggerCharacterReaction(found);
          return;
        }
      }
    }
  };

  container.addEventListener("pointermove", handlePointerMove, { passive: true });
  container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
  container.addEventListener("click", handleClick);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId && !disposed) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    },
    { threshold: 0.05 },
  );
  intersectionObserver.observe(container);

  const handleContextLost = (event: Event) => {
    event.preventDefault();
    cleanup();
    onFallback?.();
  };
  canvas.addEventListener("webglcontextlost", handleContextLost);

  let lastTime = performance.now();
  let elapsed = 0;

  const animate = (now: number) => {
    if (disposed || !isVisible) {
      rafId = 0;
      return;
    }

    const delta = Math.min((now - lastTime) / 1000, 0.08);
    lastTime = now;
    elapsed += delta;

    // Gentle totem float & spin
    totemCore.rotation.y += delta * 1.1;
    totemCore.position.y = 0.68 + Math.sin(elapsed * 2.2) * 0.05;

    // Update characters
    for (const char of characters) {
      // Hop & spin reaction physics
      if (char.hopHeight > 0 || char.hopVelocity !== 0) {
        char.hopVelocity -= 9.8 * delta;
        char.hopHeight += char.hopVelocity * delta;
        if (char.hopHeight <= 0) {
          char.hopHeight = 0;
          char.hopVelocity = 0;
        }
        char.bodyGroup.position.y = char.hopHeight;
      }

      if (char.spinBoost > 0.01) {
        const step = Math.min(char.spinBoost, delta * 9);
        char.bodyGroup.rotation.y += step;
        char.spinBoost -= step;
      } else if (char.bodyGroup.rotation.y !== 0) {
        char.bodyGroup.rotation.y = 0;
      }

      if (char.gem) {
        char.gem.rotation.y += delta * 2.1;
        char.gem.position.y = 1.08 + Math.sin(elapsed * 3 + char.walkPhase) * 0.04;
      }

      if (char.config.mode === "walk" && char.config.waypoints) {
        if (char.pauseTimer > 0) {
          char.pauseTimer -= delta;
          char.leftLeg.rotation.x *= 0.85;
          char.rightLeg.rotation.x *= 0.85;
          char.leftArm.rotation.x *= 0.85;
          char.rightArm.rotation.x *= 0.85;
        } else {
          const target = char.config.waypoints[char.waypointIndex];
          const dx = target.x - char.root.position.x;
          const dz = target.y - char.root.position.z;
          const dist = Math.hypot(dx, dz);

          if (dist < 0.06) {
            char.waypointIndex = (char.waypointIndex + 1) % char.config.waypoints.length;
            if (Math.random() < 0.35) {
              char.pauseTimer = 0.7 + Math.random() * 0.8;
            }
          } else {
            const speed = char.config.speed ?? 0.7;
            const move = Math.min(dist, speed * delta);
            char.root.position.x += (dx / dist) * move;
            char.root.position.z += (dz / dist) * move;

            const targetAngle = Math.atan2(dx, dz);
            let angleDiff = targetAngle - char.root.rotation.y;
            while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
            char.root.rotation.y += angleDiff * Math.min(1, delta * 8);

            char.walkPhase += delta * speed * 10;
            const swing = Math.sin(char.walkPhase) * 0.6;
            char.leftLeg.rotation.x = swing;
            char.rightLeg.rotation.x = -swing;
            char.leftArm.rotation.x = -swing * 0.75;
            char.rightArm.rotation.x = swing * 0.75;
          }
        }
      } else if (char.config.mode === "type") {
        // Typing animation
        char.leftArm.rotation.x = -0.85 + Math.sin(elapsed * 12) * 0.16;
        char.rightArm.rotation.x = -0.85 + Math.cos(elapsed * 13.5) * 0.16;
        char.head.rotation.x = 0.14 + Math.sin(elapsed * 2) * 0.04;
      } else if (char.config.mode === "chat") {
        // Conversational nodding & gesturing
        const offset = char.config.id === "chat-a" ? 0 : 1.7;
        char.head.rotation.x = Math.sin(elapsed * 3.2 + offset) * 0.1;
        char.rightArm.rotation.x = -0.35 + Math.sin(elapsed * 4.5 + offset) * 0.25;
        char.leftArm.rotation.z = 0.08;
      }
    }

    // Update burst particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += delta;
      if (p.life >= p.maxLife) {
        diorama.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        particles.splice(i, 1);
        continue;
      }
      p.velocity.y -= 2.2 * delta;
      p.mesh.position.addScaledVector(p.velocity, delta);
      p.mesh.rotation.y += delta * 4;
      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 1 - p.life / p.maxLife;
    }

    // Subtle pointer tilt + gentle ambient sway
    currentTiltX += (targetTiltX - currentTiltX) * 0.07;
    currentTiltY += (targetTiltY - currentTiltY) * 0.07;
    diorama.rotation.x = currentTiltX;
    diorama.rotation.y = currentTiltY + Math.sin(elapsed * 0.35) * 0.05;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  renderer.render(scene, camera);
  onReady?.();
  rafId = requestAnimationFrame(animate);

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("theme-change", handleThemeChange);
    container.removeEventListener("pointermove", handlePointerMove);
    container.removeEventListener("pointerleave", handlePointerLeave);
    container.removeEventListener("click", handleClick);
    canvas.removeEventListener("webglcontextlost", handleContextLost);

    for (const p of particles) {
      diorama.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    particles.length = 0;

    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    renderer.dispose();
  };

  return cleanup;
}
