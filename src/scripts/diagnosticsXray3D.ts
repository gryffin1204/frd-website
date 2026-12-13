import {
  AmbientLight,
  DirectionalLight,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  createCrownGeometry,
  createImplantShaftGeometry,
  createImplantThreadGeometry,
  createPulpCoreGeometry,
} from './toothGeometry';

gsap.registerPlugin(ScrollTrigger);

export function mountDiagnosticsXray3D(container: HTMLElement): () => void {
  const stageBox = (container.querySelector('[data-xray-stage]') as HTMLElement | null) || container;
  const canvas = stageBox.querySelector('canvas') as HTMLCanvasElement | null;
  const fallback = stageBox.querySelector('[data-xray-fallback]') as HTMLElement | null;
  const slider = container.querySelector('[data-xray-slider]') as HTMLInputElement | null;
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
  renderer.localClippingEnabled = true;

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 16 / 9, 0.1, 30);
  camera.position.set(0, 0.04, 5.95);

  const ambient = new AmbientLight(0xffffff, 1.1);
  const key = new DirectionalLight(0xffffff, 1.7);
  key.position.set(3, 4, 4);
  const indigoFill = new DirectionalLight(0x4438a9, 1.0);
  indigoFill.position.set(-3, 1, 2);
  scene.add(ambient, key, indigoFill);

  // Two opposing clipping planes driven by beamX (-1.15 .. +1.15)
  const solidClip = new Plane(new Vector3(-1, 0, 0), 0); // keeps x <= beamX
  const xrayClip = new Plane(new Vector3(1, 0, 0), 0);   // keeps x >= beamX

  const crownGeo = createCrownGeometry();
  const shaftGeo = createImplantShaftGeometry();
  const threadGeo = createImplantThreadGeometry();
  const pulpGeo = createPulpCoreGeometry();

  // Solid left-side glossy Tooth Blue (#589BBF) + titanium implant
  const solidGroup = new Group();
  const solidCrown = new Mesh(
    crownGeo,
    new MeshPhysicalMaterial({
      color: 0x589bbf,
      roughness: 0.18,
      clearcoat: 0.9,
      clippingPlanes: [solidClip],
    }),
  );
  const solidShaft = new Mesh(
    shaftGeo,
    new MeshStandardMaterial({
      color: 0xd0e2ee,
      roughness: 0.25,
      metalness: 0.85,
      clippingPlanes: [solidClip],
    }),
  );
  const solidThread = new Mesh(
    threadGeo,
    new MeshStandardMaterial({
      color: 0xe6f0f7,
      roughness: 0.2,
      metalness: 0.9,
      clippingPlanes: [solidClip],
    }),
  );
  solidGroup.add(solidCrown, solidShaft, solidThread);

  // Right-side X-ray cross-section view (translucent shell + wireframe + internal pulp/core)
  const xrayGroup = new Group();
  const xrayCrown = new Mesh(
    crownGeo,
    new MeshBasicMaterial({
      color: 0x589bbf,
      transparent: true,
      opacity: 0.22,
      wireframe: true,
      clippingPlanes: [xrayClip],
    }),
  );
  const xrayPulp = new Mesh(
    pulpGeo,
    new MeshBasicMaterial({
      color: 0x8ad0f5,
      transparent: true,
      opacity: 0.78,
      clippingPlanes: [xrayClip],
    }),
  );
  const xrayShaft = new Mesh(
    shaftGeo,
    new MeshBasicMaterial({
      color: 0x7cb9dc,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
      clippingPlanes: [xrayClip],
    }),
  );
  const xrayThread = new Mesh(
    threadGeo,
    new MeshBasicMaterial({
      color: 0xcbe7f7,
      transparent: true,
      opacity: 0.9,
      clippingPlanes: [xrayClip],
    }),
  );
  xrayGroup.add(xrayCrown, xrayPulp, xrayShaft, xrayThread);

  const stageGroup = new Group();
  stageGroup.add(solidGroup, xrayGroup);
  stageGroup.scale.setScalar(0.9);
  stageGroup.position.y = 0.06;
  scene.add(stageGroup);

  // Glowing vertical scan beam (Ray Orange + Ray Indigo)
  const beamGroup = new Group();
  const orangeLine = new Mesh(
    new PlaneGeometry(0.035, 3.1),
    new MeshBasicMaterial({
      color: 0xe89b45,
      transparent: true,
      opacity: 0.95,
      side: DoubleSide,
    }),
  );
  orangeLine.position.set(-0.018, 0.05, 0.95);

  const indigoLine = new Mesh(
    new PlaneGeometry(0.06, 3.1),
    new MeshBasicMaterial({
      color: 0x4438a9,
      transparent: true,
      opacity: 0.72,
      side: DoubleSide,
    }),
  );
  indigoLine.position.set(0.022, 0.05, 0.94);
  beamGroup.add(orangeLine, indigoLine);
  scene.add(beamGroup);

  let needsRender = true;
  let isVisible = true;
  let revealed = false;

  const applyBeam = (p: number) => {
    const clamped = MathUtils.clamp(p, 0.02, 0.98);
    // Sweep x from -1.05 to +1.05
    const beamX = MathUtils.lerp(-1.05, 1.05, clamped);
    solidClip.constant = beamX;
    xrayClip.constant = -beamX;
    beamGroup.position.x = beamX;
    if (slider) {
      slider.value = String(Math.round(clamped * 100));
    }
    needsRender = true;
  };
  applyBeam(0.5);

  const resize = () => {
    const rect = stageBox.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const height = Math.max(rect.height, 158);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    needsRender = true;
  };
  resize();

  // ScrollTrigger drives beam smoothly as visitor scrolls past section (no scroll hijacking)
  const scrollTrigger = ScrollTrigger.create({
    trigger: stageBox,
    start: 'top 80%',
    end: 'bottom 25%',
    scrub: 0.35,
    onUpdate: (self) => {
      applyBeam(0.12 + self.progress * 0.78);
    },
  });

  const onSliderInput = () => {
    if (!slider) return;
    applyBeam(Number(slider.value) / 100);
  };
  slider?.addEventListener('input', onSliderInput);

  let rafId = 0;
  let lastTime = performance.now();

  const renderLoop = (now: number) => {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // Gentle idle turn so 3D depth reads cleanly
    stageGroup.rotation.y += dt * 0.16;
    needsRender = true;

    if (needsRender) {
      renderer.render(scene, camera);
      needsRender = false;
      if (!revealed) {
        revealed = true;
        canvas.classList.remove('opacity-0');
        canvas.classList.add('opacity-100');
        if (fallback) fallback.classList.add('opacity-0');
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
  observer.observe(stageBox);

  const onVisibility = () => {
    if (!document.hidden && isVisible) startLoop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageBox);

  startLoop();

  return () => {
    cancelAnimationFrame(rafId);
    scrollTrigger.kill();
    observer.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    slider?.removeEventListener('input', onSliderInput);
    crownGeo.dispose();
    shaftGeo.dispose();
    threadGeo.dispose();
    pulpGeo.dispose();
    renderer.dispose();
  };
}
