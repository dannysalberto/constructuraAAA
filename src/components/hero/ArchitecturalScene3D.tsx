"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface ArchitecturalScene3DProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#5b5f66";
    ctx.fillRect(0, 0, 512, 512);

    // Architectural board-formed concrete subtle horizontal bands
    for (let y = 0; y < 512; y += 32) {
      const shade = 82 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 5})`;
      ctx.fillRect(0, y, 512, 31);
      ctx.fillStyle = "rgba(18, 20, 24, 0.35)";
      ctx.fillRect(0, y + 31, 512, 1);
    }

    // Fine aggregate mineral grain
    for (let i = 0; i < 6500; i += 1) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const alpha = Math.random() * 0.14;
      ctx.fillStyle = i % 2 === 0 ? `rgba(244,242,237,${alpha})` : `rgba(11,12,14,${alpha})`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }

    // Tie-rod architectural holes
    ctx.fillStyle = "rgba(11, 12, 14, 0.55)";
    for (let y = 16; y < 512; y += 64) {
      for (let x = 32; x < 512; x += 128) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function ArchitecturalBlueprintFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 640"
        className="h-full w-full max-w-[920px] opacity-85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Axonometric structural datum planes */}
        <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
          <polygon points="400,520 680,380 400,240 120,380" />
          <polygon points="400,470 640,350 400,230 160,350" strokeDasharray="4 4" />
          <line x1="400" y1="70" x2="400" y2="570" strokeDasharray="3 6" />
          <line x1="120" y1="380" x2="680" y2="380" strokeDasharray="3 6" />
        </g>

        {/* Monolithic cantilevered slabs */}
        <g>
          <polygon
            points="400,440 590,345 590,310 400,405"
            fill="#181B20"
            stroke="rgba(255,255,255,0.22)"
          />
          <polygon
            points="400,440 210,345 210,310 400,405"
            fill="#121418"
            stroke="rgba(255,255,255,0.18)"
          />
          <polygon
            points="400,405 590,310 400,215 210,310"
            fill="#1E2229"
            stroke="rgba(201,169,110,0.45)"
          />
        </g>

        {/* Structural core tower */}
        <g>
          <polygon
            points="400,345 480,305 480,120 400,160"
            fill="#22262E"
            stroke="rgba(255,255,255,0.24)"
          />
          <polygon
            points="400,345 320,305 320,120 400,160"
            fill="#16191F"
            stroke="rgba(255,255,255,0.2)"
          />
          <polygon
            points="400,160 480,120 400,80 320,120"
            fill="#2B303A"
            stroke="#C9A96E"
          />
        </g>

        {/* Cantilever upper bridge volume */}
        <g>
          <polygon
            points="440,260 650,155 650,125 440,230"
            fill="#1A1E24"
            stroke="#E85D2A"
            strokeWidth="1.2"
          />
          <polygon
            points="440,230 650,125 560,80 350,185"
            fill="#252A33"
            stroke="rgba(255,255,255,0.28)"
          />
        </g>

        {/* Signal datum callouts */}
        <g className="mono-tech" fill="#C9A96E" fontSize="11">
          <circle cx="650" cy="140" r="3.5" fill="#E85D2A" />
          <line x1="650" y1="140" x2="725" y2="140" stroke="#E85D2A" strokeWidth="1" />
          <text x="665" y="132" fill="#F4F2ED">
            NIVEL +42.00m
          </text>
          <text x="128" y="402" fill="#9CA0A8">
            BIM LOD 400 // AXONOMÉTRICO
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function ArchitecturalScene3D({
  pointerRef,
  scrollProgressRef,
  reducedMotion,
}: ArchitecturalScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setWebglReady(false);
      return;
    }
    const supported = hasWebGLSupport();
    setWebglReady(supported);
    if (!supported) return;

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0c0e, 0.042);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(8.8, 5.9, 10.6);
    camera.lookAt(0.4, 0.6, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Architectural studio lighting (warm amber grazing + cool twilight fill)
    const ambientLight = new THREE.AmbientLight(0xd8dde8, 0.52);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe1c2, 2.35);
    keyLight.position.set(10, 14, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5d7ca6, 1.35);
    rimLight.position.set(-12, 6, -8);
    scene.add(rimLight);

    const signalPoint = new THREE.PointLight(0xe85d2a, 6.5, 16, 1.8);
    signalPoint.position.set(2.8, 1.4, 2.6);
    scene.add(signalPoint);

    // Materials
    const concreteTexture = createConcreteTexture();
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x454952,
      map: concreteTexture,
      bumpMap: concreteTexture,
      bumpScale: 0.04,
      roughness: 0.82,
      metalness: 0.08,
    });

    const darkConcreteMat = new THREE.MeshStandardMaterial({
      color: 0x262a31,
      map: concreteTexture,
      roughness: 0.88,
      metalness: 0.12,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x16191f,
      roughness: 0.38,
      metalness: 0.86,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      roughness: 0.3,
      metalness: 0.88,
    });

    const signalMat = new THREE.MeshStandardMaterial({
      color: 0xe85d2a,
      emissive: 0xe85d2a,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.2,
    });

    const edgeLineMat = new THREE.LineBasicMaterial({
      color: 0xf4f2ed,
      transparent: true,
      opacity: 0.22,
    });

    const brassLineMat = new THREE.LineBasicMaterial({
      color: 0xc9a96e,
      transparent: true,
      opacity: 0.42,
    });

    // Root architectural group
    const root = new THREE.Group();
    root.position.set(1.35, -0.55, 0);
    scene.add(root);

    const disposables: Array<{ dispose: () => void }> = [
      concreteTexture,
      concreteMat,
      darkConcreteMat,
      steelMat,
      brassMat,
      signalMat,
      edgeLineMat,
      brassLineMat,
    ];

    const addArchitecturalBox = (
      parent: THREE.Object3D,
      size: [number, number, number],
      pos: [number, number, number],
      material: THREE.Material,
      withEdges = true,
      edgeMat: THREE.LineBasicMaterial = edgeLineMat
    ) => {
      const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.set(pos[0], pos[1], pos[2]);
      parent.add(mesh);

      if (withEdges) {
        const edgesGeo = new THREE.EdgesGeometry(geo);
        disposables.push(edgesGeo);
        const lines = new THREE.LineSegments(edgesGeo, edgeMat);
        mesh.add(lines);
      }
      return mesh;
    };

    // Datum base structural plinth + subtle BIM grid
    const baseGroup = new THREE.Group();
    root.add(baseGroup);

    addArchitecturalBox(baseGroup, [6.4, 0.26, 6.4], [0, -1.65, 0], darkConcreteMat, true);
    addArchitecturalBox(baseGroup, [5.4, 0.22, 4.4], [-0.2, -1.35, 0.2], concreteMat, true);

    const gridHelper = new THREE.GridHelper(11, 16, 0xc9a96e, 0x262a33);
    gridHelper.position.y = -1.79;
    const gridMaterials = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
      disposables.push(m);
    });
    disposables.push(gridHelper.geometry);
    root.add(gridHelper);

    // Core vertical concrete shear walls + steel exoskeletal columns
    const coreGroup = new THREE.Group();
    root.add(coreGroup);

    // Main monolithic shear core
    addArchitecturalBox(coreGroup, [1.55, 5.2, 1.55], [-0.95, 1.0, -0.55], concreteMat, true);
    // Secondary offset concrete pier
    addArchitecturalBox(coreGroup, [0.52, 4.4, 2.3], [1.65, 0.6, -1.0], darkConcreteMat, true);

    // Exoskeleton steel columns
    const columnCoords: Array<[number, number]> = [
      [-2.35, 1.65],
      [0.45, 1.65],
      [2.35, 1.65],
      [2.35, -1.65],
      [-2.35, -1.65],
    ];
    columnCoords.forEach(([cx, cz]) => {
      addArchitecturalBox(coreGroup, [0.14, 4.6, 0.14], [cx, 0.7, cz], steelMat, false);
    });

    // Explodable modular floor levels (animated on scroll)
    const level1 = new THREE.Group();
    const level2 = new THREE.Group();
    const level3 = new THREE.Group();
    root.add(level1, level2, level3);

    // Level 1: Heavy cantilevered podium deck
    addArchitecturalBox(level1, [5.4, 0.34, 3.6], [0.25, -0.25, 0.45], concreteMat, true);
    addArchitecturalBox(level1, [5.44, 0.05, 0.08], [0.25, -0.06, 2.26], brassMat, false);

    // Level 2: Asymmetric cantilevered bridge block (signature brutalist cantilever)
    addArchitecturalBox(level2, [5.8, 0.85, 2.15], [0.85, 1.15, 0.55], darkConcreteMat, true, brassLineMat);
    addArchitecturalBox(level2, [0.12, 0.86, 2.18], [3.76, 1.15, 0.55], signalMat, false);
    // Recessed brass beam soffit
    addArchitecturalBox(level2, [4.8, 0.07, 0.12], [0.95, 0.69, 1.55], brassMat, false);

    // Level 3: Upper structural crown + steel truss frame
    addArchitecturalBox(level3, [4.2, 0.42, 3.2], [-0.45, 2.65, -0.2], concreteMat, true);
    addArchitecturalBox(level3, [4.6, 0.09, 0.09], [-0.45, 3.1, 1.38], steelMat, false);
    addArchitecturalBox(level3, [4.6, 0.09, 0.09], [-0.45, 3.1, -1.78], steelMat, false);

    // Floating BIM wireframe bounding cage & orange laser datum axis
    const cageGeo = new THREE.BoxGeometry(6.8, 5.8, 5.2);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    disposables.push(cageGeo, cageEdges);
    const cageLines = new THREE.LineSegments(cageEdges, brassLineMat);
    cageLines.position.set(0.35, 1.05, 0.1);
    root.add(cageLines);

    // Signal orange vertical laser datum bar
    addArchitecturalBox(root, [0.035, 6.2, 0.035], [3.76, 1.15, 2.72], signalMat, false);

    // Resize observer for crisp fluid responsiveness
    const handleResize = () => {
      if (!container) return;
      const nextWidth = container.clientWidth || 1;
      const nextHeight = container.clientHeight || 1;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with smooth damping for cursor & scroll
    let frameId = 0;
    let currentRotY = -0.52;
    let currentRotX = 0.08;
    let currentScroll = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const targetScroll = scrollProgressRef.current;
      currentScroll += (targetScroll - currentScroll) * 0.08;

      const targetRotY =
        -0.52 +
        pointerRef.current.x * 0.32 +
        currentScroll * 0.95 +
        Math.sin(elapsed * 0.25) * 0.05;
      const targetRotX =
        0.08 + pointerRef.current.y * 0.16 + currentScroll * 0.22;

      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentRotX += (targetRotX - currentRotX) * 0.06;

      root.rotation.y = currentRotY;
      root.rotation.x = currentRotX;

      // Exploded axonometric slab elevation linked to scroll progress
      level1.position.y = currentScroll * 0.32;
      level2.position.y = currentScroll * 0.85;
      level2.position.x = currentScroll * 0.45;
      level3.position.y = currentScroll * 1.45;
      cageLines.scale.setScalar(1 + currentScroll * 0.06);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef, scrollProgressRef, reducedMotion]);

  if (webglReady === false) {
    return <ArchitecturalBlueprintFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-hidden="true"
    />
  );
}
