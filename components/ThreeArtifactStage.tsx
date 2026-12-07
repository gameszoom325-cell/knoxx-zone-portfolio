'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeArtifactStageProps {
  variant?: 'hero' | 'contact';
  fallbackImage: string;
  alt: string;
}

export function ThreeArtifactStage({
  variant = 'hero',
  fallbackImage,
  alt,
}: ThreeArtifactStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    setWebglActive(true);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === 'hero' ? 5.2 : 4.8);
    renderer.setSize(width, height, false);

    // Core sculptural polyhedron + acid-lime wireframe cage + orbital ring
    const group = new THREE.Group();
    scene.add(group);

    const coreGeo =
      variant === 'hero'
        ? new THREE.IcosahedronGeometry(1.35, 1)
        : new THREE.OctahedronGeometry(1.3, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x16161b,
      roughness: 0.28,
      metalness: 0.85,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xccff00,
      transparent: true,
      opacity: 0.52,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    wireMesh.scale.setScalar(1.06);
    group.add(wireMesh);

    const ringGeo = new THREE.TorusGeometry(1.95, 0.012, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xccff00,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.14;
    group.add(ringMesh);

    // Ambient + rim lighting
    const ambient = new THREE.AmbientLight(0xf5f5f7, 0.45);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 6);
    const limeRim = new THREE.PointLight(0xccff00, 12, 18);
    limeRim.position.set(-3.2, -1.8, 3.0);
    scene.add(ambient, keyLight, limeRim);

    // Minimal geometric coordinate points
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.25 + (i % 3) * 0.28;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0xccff00,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    group.add(points);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = (e.clientX - rect.left) / rect.width - 0.5;
      pointer.targetY = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      group.rotation.y = t * 0.24 + pointer.x * 0.9;
      group.rotation.x = Math.sin(t * 0.35) * 0.14 - pointer.y * 0.7;
      ringMesh.rotation.z = t * 0.18;
      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer?.dispose();
    };
  }, [variant]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-surface-dim">
      {!webglActive && (
        <img
          src={fallbackImage}
          alt={alt}
          className="w-full h-full object-cover"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(204,255,0,0.09) 0%, rgba(14,14,17,0.35) 75%)',
        }}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
