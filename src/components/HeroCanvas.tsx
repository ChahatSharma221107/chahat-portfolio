import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold the entire neural sphere
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // 1. Generate Neural Network Nodes
    const nodeCount = 120;
    const radius = 80;
    const nodePositions: THREE.Vector3[] = [];
    const nodeColors: number[] = [];

    const cyanColor = new THREE.Color('#00f2fe');
    const blueColor = new THREE.Color('#3b82f6');
    const violetColor = new THREE.Color('#a855f7');
    const amberColor = new THREE.Color('#f59e0b');

    // Distribute points on sphere using Fibonacci sphere distribution
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      // Add slight jitter for organic neural cluster look
      const jitter = 0.9 + Math.random() * 0.2;
      const pos = new THREE.Vector3(x * radius * jitter, y * radius * jitter, z * radius * jitter);
      nodePositions.push(pos);

      // Color selection
      const rand = Math.random();
      const col = rand < 0.45 ? cyanColor : rand < 0.75 ? blueColor : rand < 0.95 ? violetColor : amberColor;
      nodeColors.push(col.r, col.g, col.b);
    }

    // Node Points Geometry
    const nodesGeometry = new THREE.BufferGeometry();
    const flatPosArray = new Float32Array(nodePositions.length * 3);
    for (let i = 0; i < nodePositions.length; i++) {
      flatPosArray[i * 3] = nodePositions[i].x;
      flatPosArray[i * 3 + 1] = nodePositions[i].y;
      flatPosArray[i * 3 + 2] = nodePositions[i].z;
    }
    nodesGeometry.setAttribute('position', new THREE.BufferAttribute(flatPosArray, 3));
    nodesGeometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(nodeColors), 3));

    // Circle texture for smooth glowing points
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.3, 'rgba(0, 242, 254, 0.8)');
      gradient.addColorStop(0.7, 'rgba(59, 130, 246, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const pointTexture = new THREE.CanvasTexture(canvas);

    const nodesMaterial = new THREE.PointsMaterial({
      size: 7,
      vertexColors: true,
      map: pointTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const nodesMesh = new THREE.Points(nodesGeometry, nodesMaterial);
    sphereGroup.add(nodesMesh);

    // 2. Connect Nearby Nodes with Synapse Lines
    const maxDistance = 42;
    const linePositions: number[] = [];
    const lineColors: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDistance) {
          linePositions.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z);
          linePositions.push(nodePositions[j].x, nodePositions[j].y, nodePositions[j].z);

          // Alpha fade by distance
          const alpha = 1 - dist / maxDistance;
          lineColors.push(0.02, 0.8 * alpha, 0.95 * alpha);
          lineColors.push(0.5 * alpha, 0.2 * alpha, 0.9 * alpha);
        }
      }
    }

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    linesGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    sphereGroup.add(linesMesh);

    // 3. Surrounding Orbital Rings (Data Axis / Gyroscope rings)
    const ringGeometry1 = new THREE.RingGeometry(95, 96, 64);
    const ringMaterial1 = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
      wireframe: true,
    });
    const ring1 = new THREE.Mesh(ringGeometry1, ringMaterial1);
    ring1.rotation.x = Math.PI / 3;
    sphereGroup.add(ring1);

    const ringGeometry2 = new THREE.RingGeometry(105, 105.8, 64);
    const ringMaterial2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.2,
      wireframe: true,
    });
    const ring2 = new THREE.Mesh(ringGeometry2, ringMaterial2);
    ring2.rotation.y = Math.PI / 4;
    sphereGroup.add(ring2);

    // 4. Subtle Outer Floating Data Dust
    const dustCount = 80;
    const dustGeometry = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 100 + Math.random() * 50;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.random() * Math.PI;
      dustPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      dustPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      dustPos[i * 3 + 2] = r * Math.cos(ph);
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMaterial = new THREE.PointsMaterial({
      size: 3,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const dustMesh = new THREE.Points(dustGeometry, dustMaterial);
    sphereGroup.add(dustMesh);

    // Mouse movement state
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      mouseX = x / (rect.width / 2);
      mouseY = y / (rect.height / 2);
      targetRotationY = mouseX * 0.8;
      targetRotationX = -mouseY * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Constant gentle rotation
      sphereGroup.rotation.y += 0.003;
      sphereGroup.rotation.x += 0.001;

      // Smooth mouse lerp
      sphereGroup.rotation.y += (targetRotationY - sphereGroup.rotation.y * 0.2) * 0.02;
      sphereGroup.rotation.x += (targetRotationX - sphereGroup.rotation.x * 0.2) * 0.02;

      // Independent ring rotations
      ring1.rotation.z = elapsedTime * 0.08;
      ring2.rotation.x = elapsedTime * 0.05;

      // Subtle breath pulse
      const scale = 1 + Math.sin(elapsedTime * 1.5) * 0.02;
      nodesMesh.scale.set(scale, scale, scale);
      linesMesh.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      nodesGeometry.dispose();
      nodesMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      ringGeometry1.dispose();
      ringMaterial1.dispose();
      ringGeometry2.dispose();
      ringMaterial2.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      pointTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] lg:h-[540px] flex items-center justify-center">
      {/* Ambient background glow behind sphere */}
      <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
        title="Interactive Neural Cluster — Drag to Rotate"
      />
      {/* Technical HUD Overlay Overlayed on the 3D canvas */}
      <div className="absolute bottom-2 right-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 font-mono text-[11px] text-cyan-500 dark:text-cyan-400 light:text-cyan-700 bg-dark-900/80 dark:bg-dark-900/80 light:bg-white/90 px-2.5 py-1 rounded border border-cyan-500/20 dark:border-cyan-500/20 light:border-slate-300 backdrop-blur-sm shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>3D_CLUSTER // 120_NODES_ACTIVE</span>
      </div>
    </div>
  );
};
