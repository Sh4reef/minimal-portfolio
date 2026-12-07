import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const MODES = [
  { id: 0, code: "01", label: "GEODESIC" },
  { id: 1, code: "02", label: "MOBIUS" },
  { id: 2, code: "03", label: "LATTICE" },
];

export default function HeroSculpture3D() {
  const mountRef = useRef(null);
  const modeRef = useRef(0);
  const [mode, setMode] = useState(0);
  const [mounted, setMounted] = useState(false);

  const cycleMode = (nextMode) => {
    const target =
      typeof nextMode === "number" ? nextMode : (modeRef.current + 1) % MODES.length;
    modeRef.current = target;
    setMode(target);
  };

  useEffect(() => {
    setMounted(true);
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting — crisp studio setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x2563eb, 4.5, 14);
    rimLight.position.set(-3.5, -2.5, 3);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0x818cf8, 2.5, 12);
    warmFill.position.set(3, -3, -2);
    scene.add(warmFill);

    // Root sculpture group
    const root = new THREE.Group();
    scene.add(root);

    // Shared materials
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.25,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });

    const subtleWireMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });

    // --- MODE 0: GEODESIC CORE ---
    const group0 = new THREE.Group();
    const icoCoreGeo = new THREE.IcosahedronGeometry(1.08, 1);
    const icoCore = new THREE.Mesh(icoCoreGeo, coreMat);
    const icoCageGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const icoCage = new THREE.Mesh(icoCageGeo, wireMat);

    const orbitRingGeo = new THREE.TorusGeometry(1.85, 0.012, 12, 96);
    const orbitRing = new THREE.Mesh(orbitRingGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2.6;

    const satGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const sat1 = new THREE.Mesh(satGeo, nodeMat);
    sat1.position.set(1.85, 0, 0);
    const satPivot = new THREE.Group();
    satPivot.rotation.x = Math.PI / 2.6;
    satPivot.add(sat1);

    group0.add(icoCore, icoCage, orbitRing, satPivot);
    root.add(group0);

    // --- MODE 1: KINETIC TORUS KNOT ---
    const group1 = new THREE.Group();
    const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.28, 140, 24, 2, 3);
    const knotCore = new THREE.Mesh(knotGeo, coreMat);
    const knotWireGeo = new THREE.TorusKnotGeometry(0.97, 0.295, 90, 16, 2, 3);
    const knotWire = new THREE.Mesh(knotWireGeo, wireMat);
    group1.add(knotCore, knotWire);
    group1.visible = false;
    root.add(group1);

    // --- MODE 2: ORBITAL LATTICE ---
    const group2 = new THREE.Group();
    const octInnerGeo = new THREE.OctahedronGeometry(0.75, 0);
    const octInner = new THREE.Mesh(octInnerGeo, coreMat);
    const octMidGeo = new THREE.OctahedronGeometry(1.25, 1);
    const octMid = new THREE.Mesh(octMidGeo, wireMat);
    const octOuterGeo = new THREE.IcosahedronGeometry(1.68, 0);
    const octOuter = new THREE.Mesh(octOuterGeo, subtleWireMat);
    const gRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.014, 8, 80), ringMat);
    const gRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.014, 8, 80), ringMat);
    gRing2.rotation.y = Math.PI / 2;
    group2.add(octInner, octMid, octOuter, gRing1, gRing2);
    group2.visible = false;
    root.add(group2);

    const groups = [group0, group1, group2];

    // Subtle ambient floating particles
    const particleCount = 48;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.0 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    // Pointer & drag interaction
    let targetX = 0;
    let targetY = 0;
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let dragVel = { x: 0, y: 0 };
    let currentScale = 0.85;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = ny * 0.45;
      targetY = nx * 0.55;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        dragVel.y = dx * 0.012;
        dragVel.x = dy * 0.012;
        root.rotation.y += dragVel.y;
        root.rotation.x += dragVel.x;
        prevPointer = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    let animId = 0;
    let activeMode = modeRef.current;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (activeMode !== modeRef.current) {
        activeMode = modeRef.current;
        groups.forEach((g, idx) => {
          g.visible = idx === activeMode;
        });
        currentScale = 0.72;
      }

      currentScale += (1.0 - currentScale) * 0.09;
      root.scale.setScalar(currentScale);

      if (!isDragging) {
        dragVel.x *= 0.94;
        dragVel.y *= 0.94;
        root.rotation.x += (targetX - root.rotation.x) * 0.04 + dragVel.x;
        root.rotation.y += (targetY + t * 0.28 - root.rotation.y) * 0.04 + dragVel.y;
      }

      // Subtle inner choreography per mode
      icoCore.rotation.y = t * 0.25;
      icoCage.rotation.y = -t * 0.18;
      icoCage.rotation.z = Math.sin(t * 0.4) * 0.15;
      satPivot.rotation.z = t * 0.85;

      knotCore.rotation.z = t * 0.15;
      knotWire.rotation.z = t * 0.15;

      octInner.rotation.y = t * 0.5;
      octMid.rotation.x = -t * 0.25;
      octOuter.rotation.z = t * 0.15;
      gRing1.rotation.x = t * 0.4;
      gRing2.rotation.z = -t * 0.35;

      particles.rotation.y = -t * 0.08;
      root.position.y = Math.sin(t * 1.1) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);

      [icoCoreGeo, icoCageGeo, orbitRingGeo, satGeo, knotGeo, knotWireGeo, octInnerGeo, octMidGeo, octOuterGeo, pGeo].forEach(
        (g) => g.dispose()
      );
      [coreMat, wireMat, subtleWireMat, nodeMat, ringMat, pMat].forEach((m) =>
        m.dispose()
      );
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center select-none">
      <div
        ref={mountRef}
        onClick={() => cycleMode()}
        title="Drag to orbit · Click to morph 3D sculpture"
        className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] cursor-grab active:cursor-grabbing relative"
        aria-label="Interactive 3D geometric sculpture"
      >
        {!mounted && (
          <div className="w-full h-full rounded-full border border-slate-200/70 animate-pulse" />
        )}
      </div>
      <div className="flex items-center gap-1.5 mt-1">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => cycleMode(m.id)}
              className={`font-mono text-[10px] tracking-wider px-2.5 py-1 rounded-full transition-all duration-300 ${
                active
                  ? "bg-slate-950 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {m.code} {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
