import * as THREE from "three";

export interface HeroSceneOptions {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  onReady?: () => void;
  onFallback?: () => void;
}

/**
 * Initializes a lightweight, calm Three.js placeholder sculpture (Opsi A: ambient + pointer tilt).
 * Designed to be swapped cleanly with a compressed Blender .glb asset via GLTFLoader later.
 */
export function mountHeroScene({ container, canvas, onReady, onFallback }: HeroSceneOptions): () => void {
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
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.25, 5.2);

  // Studio-style three-point lighting
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0x93c5fd, 2.2);
  keyLight.position.set(3.5, 4, 4);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
  rimLight.position.set(-4, -2, -3);
  scene.add(rimLight);

  // Placeholder geometric composition (replace with Blender .glb model when ready)
  const group = new THREE.Group();
  scene.add(group);

  const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.72,
    roughness: 0.28,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  const wireGeo = new THREE.IcosahedronGeometry(1.16, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  group.add(wireMesh);

  const ringGeo = new THREE.TorusGeometry(1.68, 0.022, 16, 96);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    metalness: 0.85,
    roughness: 0.2,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = Math.PI * 0.38;
  ringMesh.rotation.y = -Math.PI * 0.14;
  group.add(ringMesh);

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

  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let isHovered = false;
  let isVisible = true;
  let rafId = 0;
  let disposed = false;

  const handlePointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    targetTiltY = nx * 0.35;
    targetTiltX = ny * 0.25;
  };

  const handlePointerEnter = () => {
    isHovered = true;
  };

  const handlePointerLeave = () => {
    isHovered = false;
    targetTiltX = 0;
    targetTiltY = 0;
  };

  container.addEventListener("pointermove", handlePointerMove, { passive: true });
  container.addEventListener("pointerenter", handlePointerEnter, { passive: true });
  container.addEventListener("pointerleave", handlePointerLeave, { passive: true });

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

  const animate = (now: number) => {
    if (disposed || !isVisible) {
      rafId = 0;
      return;
    }

    const delta = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    // Calm ambient rotation, slowing gently when pointer is over the canvas
    const spinSpeed = isHovered ? 0.08 : 0.22;
    coreMesh.rotation.y += delta * spinSpeed;
    wireMesh.rotation.y += delta * spinSpeed;
    ringMesh.rotation.z -= delta * spinSpeed * 0.55;

    currentTiltX += (targetTiltX - currentTiltX) * 0.06;
    currentTiltY += (targetTiltY - currentTiltY) * 0.06;
    group.rotation.x = currentTiltX;
    group.rotation.y = currentTiltY;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  // Render first frame synchronously before signaling ready
  renderer.render(scene, camera);
  onReady?.();
  rafId = requestAnimationFrame(animate);

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    container.removeEventListener("pointermove", handlePointerMove);
    container.removeEventListener("pointerenter", handlePointerEnter);
    container.removeEventListener("pointerleave", handlePointerLeave);
    canvas.removeEventListener("webglcontextlost", handleContextLost);

    coreGeo.dispose();
    coreMat.dispose();
    wireGeo.dispose();
    wireMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
    renderer.dispose();
  };

  return cleanup;
}
