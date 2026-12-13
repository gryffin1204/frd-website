import {
  ACESFilmicToneMapping,
  AmbientLight,
  CylinderGeometry,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from 'three';
import {
  createCrownGeometry,
  createImplantShaftGeometry,
  createImplantThreadGeometry,
} from './toothGeometry';

export function mountHeroTooth3D(container: HTMLElement): () => void {
  const canvas = container.querySelector('canvas') as HTMLCanvasElement | null;
  const fallback = container.querySelector('[data-hero-fallback]') as HTMLElement | null;
  if (!canvas) return () => {};

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 4 / 3, 0.1, 30);
  camera.position.set(0, 0.05, 5.4);

  // Clean studio lighting matching Mist (#F4F9FC) palette
  const ambient = new AmbientLight(0xffffff, 1.15);
  const keyLight = new DirectionalLight(0xffffff, 1.85);
  keyLight.position.set(3.5, 5, 4.5);
  const rimIndigo = new DirectionalLight(0x4438a9, 0.9);
  rimIndigo.position.set(-4, 1.5, -2.5);
  const warmFill = new DirectionalLight(0xe89b45, 0.65);
  warmFill.position.set(3.5, -2.5, 2.5);
  scene.add(ambient, keyLight, rimIndigo, warmFill);

  const rootGroup = new Group();
  const modelGroup = new Group();

  // Glossy Tooth Blue (#589BBF) ceramic crown
  const crownGeo = createCrownGeometry();
  const crownMat = new MeshPhysicalMaterial({
    color: 0x589bbf,
    roughness: 0.18,
    metalness: 0.04,
    clearcoat: 0.92,
    clearcoatRoughness: 0.1,
    reflectivity: 0.85,
  });
  const crownMesh = new Mesh(crownGeo, crownMat);

  // Titanium implant screw (#DCEAF2 / #2D6A8A)
  const shaftGeo = createImplantShaftGeometry();
  const shaftMat = new MeshStandardMaterial({
    color: 0xd0e2ee,
    roughness: 0.26,
    metalness: 0.82,
  });
  const shaftMesh = new Mesh(shaftGeo, shaftMat);

  const collarGeo = new CylinderGeometry(0.43, 0.37, 0.1, 36);
  const collarMat = new MeshStandardMaterial({
    color: 0x2d6a8a,
    roughness: 0.28,
    metalness: 0.65,
  });
  const collarMesh = new Mesh(collarGeo, collarMat);
  collarMesh.position.y = -0.02;

  const threadGeo = createImplantThreadGeometry();
  const threadMat = new MeshStandardMaterial({
    color: 0xe6f0f7,
    roughness: 0.22,
    metalness: 0.88,
  });
  const threadMesh = new Mesh(threadGeo, threadMat);

  modelGroup.add(crownMesh, shaftMesh, collarMesh, threadMesh);

  // Orbiting Ray Indigo (#4438A9) & Ray Orange (#E89B45) rings
  const orangeOrbit = new Mesh(
    new TorusGeometry(1.42, 0.02, 16, 110),
    new MeshStandardMaterial({
      color: 0xe89b45,
      emissive: 0xe89b45,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    }),
  );
  orangeOrbit.rotation.set(Math.PI * 0.42, Math.PI * 0.14, 0.15);

  const indigoOrbit = new Mesh(
    new TorusGeometry(1.58, 0.017, 16, 110),
    new MeshStandardMaterial({
      color: 0x4438a9,
      emissive: 0x4438a9,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    }),
  );
  indigoOrbit.rotation.set(-Math.PI * 0.34, -Math.PI * 0.18, -0.2);

  rootGroup.add(modelGroup, orangeOrbit, indigoOrbit);
  rootGroup.position.y = 0.08;
  scene.add(rootGroup);

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const height = Math.max(rect.height, 210);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();

  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    targetMouseX = MathUtils.clamp(nx, -1.4, 1.4) * 0.16;
    targetMouseY = MathUtils.clamp(ny, -1.4, 1.4) * 0.1;
  };
  if (isFinePointer) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
  }

  let isVisible = true;
  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let revealed = false;

  const renderLoop = (now: number) => {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    // Slow float & smooth continuous spin
    modelGroup.position.y = Math.sin(elapsed * 1.15) * 0.06;
    modelGroup.rotation.y += dt * 0.32;

    // Orbital rays revolve gently
    orangeOrbit.rotation.z += dt * 0.28;
    indigoOrbit.rotation.z -= dt * 0.24;

    // Damped mouse tilt on desktop
    currentTiltY += (targetMouseX - currentTiltY) * 0.06;
    currentTiltX += (targetMouseY - currentTiltX) * 0.06;
    rootGroup.rotation.y = currentTiltY;
    rootGroup.rotation.x = currentTiltX;

    renderer.render(scene, camera);

    if (!revealed) {
      revealed = true;
      canvas.classList.remove('opacity-0');
      canvas.classList.add('opacity-100');
      if (fallback) {
        fallback.classList.add('opacity-0');
      }
    }

    rafId = requestAnimationFrame(renderLoop);
  };

  const startLoop = () => {
    if (!rafId && isVisible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderLoop);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible) startLoop();
    },
    { threshold: 0.05 },
  );
  observer.observe(container);

  const onVisibility = () => {
    if (!document.hidden && isVisible) startLoop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const ro = new ResizeObserver(() => resize());
  ro.observe(container);

  startLoop();

  return () => {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    if (isFinePointer) window.removeEventListener('pointermove', onPointerMove);
    crownGeo.dispose();
    shaftGeo.dispose();
    collarGeo.dispose();
    threadGeo.dispose();
    renderer.dispose();
  };
}
