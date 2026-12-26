'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Camera,
  Cylinder,
  Mesh,
  Plane,
  Program,
  Renderer,
  Sphere,
  Torus,
  Transform,
} from 'ogl';

export type SkillSceneVariant =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools'
  | 'genai';

interface SkillCapsule3DProps {
  variant: SkillSceneVariant;
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 position;
  attribute vec3 normal;

  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;

  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  uniform vec3 uRimColor;
  uniform float uEmissive;

  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);

    vec3 keyLight = normalize(vec3(0.6, 0.85, 0.75));
    vec3 fillLight = normalize(vec3(-0.7, -0.3, 0.5));

    float diffKey = max(dot(n, keyLight), 0.0);
    float diffFill = max(dot(n, fillLight), 0.0) * 0.35;

    float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4);
    vec3 halfVec = normalize(keyLight + v);
    float spec = pow(max(dot(n, halfVec), 0.0), 28.0) * 0.35;

    vec3 lit = uColor * (0.36 + diffKey * 0.72 + diffFill) + uRimColor * rim * 0.45 + vec3(spec) + uColor * uEmissive;
    gl_FragColor = vec4(lit, 1.0);
  }
`;

const CORAL: [number, number, number] = [252 / 255, 138 / 255, 125 / 255];
const CREAM: [number, number, number] = [240 / 255, 236 / 255, 230 / 255];
const SLATE: [number, number, number] = [62 / 255, 62 / 255, 68 / 255];
const MUTED: [number, number, number] = [148 / 255, 142 / 255, 136 / 255];

function makeProgram(
  gl: Renderer['gl'],
  color: [number, number, number],
  rimColor: [number, number, number] = CORAL,
  emissive = 0.05
) {
  return new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    uniforms: {
      uColor: { value: color },
      uRimColor: { value: rimColor },
      uEmissive: { value: emissive },
    },
  });
}

function buildSceneObjects(
  gl: Renderer['gl'],
  root: Transform,
  variant: SkillSceneVariant
): (t: number) => void {
  if (variant === 'languages') {
    const core = new Mesh(gl, {
      geometry: new Box(gl, { width: 0.95, height: 0.95, depth: 0.95 }),
      program: makeProgram(gl, CORAL, CREAM, 0.08),
    });
    core.setParent(root);

    const ring = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 1.05, tube: 0.09, radialSegments: 16, tubularSegments: 48 }),
      program: makeProgram(gl, CREAM, CORAL, 0.04),
    });
    ring.rotation.x = Math.PI * 0.35;
    ring.setParent(root);

    const satellites: Mesh[] = [];
    const offsets: [number, number, number][] = [
      [-1.35, 0.45, 0.2],
      [1.35, -0.45, -0.2],
      [0.2, 0.95, -0.5],
    ];
    offsets.forEach((pos, i) => {
      const sat = new Mesh(gl, {
        geometry: new Box(gl, { width: 0.34, height: 0.34, depth: 0.34 }),
        program: makeProgram(gl, i === 1 ? CORAL : SLATE, CREAM, 0.04),
      });
      sat.position.set(pos[0], pos[1], pos[2]);
      sat.setParent(root);
      satellites.push(sat);
    });

    return (t: number) => {
      core.rotation.x = t * 0.7;
      core.rotation.y = t * 0.9;
      ring.rotation.z = t * 0.55;
      ring.rotation.y = Math.sin(t * 0.6) * 0.35;
      satellites.forEach((sat, i) => {
        sat.rotation.x = t * (0.8 + i * 0.25);
        sat.rotation.y = t * (0.6 + i * 0.2);
        sat.position.y = offsets[i][1] + Math.sin(t * 1.4 + i * 2.1) * 0.14;
      });
    };
  }

  if (variant === 'frontend') {
    const cards: { mesh: Mesh; basePos: [number, number, number]; phase: number }[] = [];
    const specs: {
      w: number;
      h: number;
      pos: [number, number, number];
      color: [number, number, number];
      phase: number;
    }[] = [
      { w: 1.7, h: 1.05, pos: [0, 0, -0.35], color: SLATE, phase: 0 },
      { w: 1.25, h: 0.78, pos: [-0.45, 0.22, 0.15], color: CREAM, phase: 1.2 },
      { w: 0.92, h: 0.62, pos: [0.58, -0.18, 0.45], color: CORAL, phase: 2.4 },
      { w: 0.52, h: 0.52, pos: [-0.88, -0.35, 0.48], color: MUTED, phase: 3.1 },
    ];

    specs.forEach((s) => {
      const mesh = new Mesh(gl, {
        geometry: new Box(gl, { width: s.w, height: s.h, depth: 0.08 }),
        program: makeProgram(gl, s.color, s.color === CORAL ? CREAM : CORAL, 0.06),
      });
      mesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
      mesh.setParent(root);
      cards.push({ mesh, basePos: s.pos, phase: s.phase });
    });

    root.rotation.y = -0.22;
    root.rotation.x = 0.12;

    return (t: number) => {
      root.rotation.y = -0.22 + Math.sin(t * 0.65) * 0.24;
      cards.forEach(({ mesh, basePos, phase }) => {
        mesh.position.y = basePos[1] + Math.sin(t * 1.25 + phase) * 0.08;
        mesh.position.z = basePos[2] + Math.cos(t * 0.9 + phase) * 0.06;
      });
    };
  }

  if (variant === 'backend') {
    const outerRing = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 0.92, tube: 0.14, radialSegments: 18, tubularSegments: 48 }),
      program: makeProgram(gl, SLATE, CORAL, 0.05),
    });
    outerRing.setParent(root);

    const innerRing = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 0.58, tube: 0.11, radialSegments: 16, tubularSegments: 40 }),
      program: makeProgram(gl, CORAL, CREAM, 0.08),
    });
    innerRing.setParent(root);

    const core = new Mesh(gl, {
      geometry: new Sphere(gl, { radius: 0.28, widthSegments: 20, heightSegments: 16 }),
      program: makeProgram(gl, CREAM, CORAL, 0.08),
    });
    core.setParent(root);

    const nodes: Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const node = new Mesh(gl, {
        geometry: new Sphere(gl, { radius: 0.14, widthSegments: 14, heightSegments: 12 }),
        program: makeProgram(gl, i === 0 ? CORAL : CREAM, CORAL, 0.08),
      });
      node.setParent(root);
      nodes.push(node);
    }

    return (t: number) => {
      outerRing.rotation.x = t * 0.55;
      outerRing.rotation.y = t * 0.4;
      innerRing.rotation.x = -t * 0.75;
      innerRing.rotation.z = t * 0.5;
      nodes.forEach((node, i) => {
        const angle = t * 1.2 + (i * Math.PI * 2) / 3;
        node.position.set(Math.cos(angle) * 1.25, Math.sin(angle * 1.5) * 0.45, Math.sin(angle) * 0.7);
      });
    };
  }

  if (variant === 'genai') {
    const core = new Mesh(gl, {
      geometry: new Sphere(gl, { radius: 0.42, widthSegments: 24, heightSegments: 20 }),
      program: makeProgram(gl, CORAL, CREAM, 0.1),
    });
    core.setParent(root);

    const halo = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 0.96, tube: 0.08, radialSegments: 16, tubularSegments: 48 }),
      program: makeProgram(gl, SLATE, CORAL, 0.06),
    });
    halo.setParent(root);

    const satellites: Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const sat = new Mesh(gl, {
        geometry: new Sphere(gl, { radius: 0.16, widthSegments: 16, heightSegments: 12 }),
        program: makeProgram(gl, i % 2 === 0 ? CREAM : CORAL, CORAL, 0.08),
      });
      sat.setParent(root);
      satellites.push(sat);
    }

    return (t: number) => {
      const pulse = 1 + Math.sin(t * 2) * 0.06;
      core.scale.set(pulse, pulse, pulse);
      halo.rotation.x = 0.7 + t * 0.45;
      halo.rotation.y = t * 0.55;
      satellites.forEach((sat, i) => {
        const angle = t * 1.1 + (i * Math.PI) / 2;
        sat.position.set(
          Math.cos(angle) * 1.15,
          Math.sin(angle * 1.3 + i) * 0.55,
          Math.sin(angle) * 0.75
        );
      });
    };
  }

  if (variant === 'tools') {
    const outerGear = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 0.72, tube: 0.14, radialSegments: 14, tubularSegments: 36 }),
      program: makeProgram(gl, SLATE, CORAL, 0.06),
    });
    outerGear.position.set(-0.42, 0, 0);
    outerGear.setParent(root);

    const innerGear = new Mesh(gl, {
      geometry: new Torus(gl, { radius: 0.52, tube: 0.12, radialSegments: 14, tubularSegments: 32 }),
      program: makeProgram(gl, CORAL, CREAM, 0.08),
    });
    innerGear.position.set(0.45, 0.08, 0.15);
    innerGear.setParent(root);

    const coreBlock = new Mesh(gl, {
      geometry: new Box(gl, { width: 0.44, height: 0.44, depth: 0.44 }),
      program: makeProgram(gl, CREAM, CORAL, 0.08),
    });
    coreBlock.setParent(root);

    return (t: number) => {
      outerGear.rotation.x = 0.5 + t * 0.45;
      outerGear.rotation.y = t * 0.65;
      innerGear.rotation.x = -0.4 + t * 0.55;
      innerGear.rotation.z = -t * 0.8;
      coreBlock.rotation.x = t * 0.7;
      coreBlock.rotation.y = t * 0.9;
    };
  }

  // database: isometric cluster of stacked cylinders & cubes
  const cluster = new Transform();
  cluster.setParent(root);
  cluster.rotation.x = 0.52;
  cluster.rotation.y = 0.78;

  const items: { mesh: Mesh; baseY: number; phase: number }[] = [];
  const grid: [number, number, number, [number, number, number], boolean][] = [
    [-0.65, 0, -0.45, SLATE, false],
    [0.0, 0.15, -0.45, CORAL, true],
    [0.65, -0.05, -0.45, CREAM, false],
    [-0.65, -0.1, 0.3, CREAM, false],
    [0.0, 0.28, 0.3, CORAL, true],
    [0.65, 0.05, 0.3, SLATE, false],
  ];

  grid.forEach(([x, y, z, color, isCylinder], idx) => {
    const geometry = isCylinder
      ? new Cylinder(gl, { radiusTop: 0.28, radiusBottom: 0.28, height: 0.58, radialSegments: 20 })
      : new Box(gl, { width: 0.48, height: 0.48, depth: 0.48 });

    const mesh = new Mesh(gl, {
      geometry,
      program: makeProgram(gl, color, color === CORAL ? CREAM : CORAL, 0.06),
    });
    mesh.position.set(x, y, z);
    mesh.setParent(cluster);
    items.push({ mesh, baseY: y, phase: idx * 0.85 });
  });

  // Subtle base plane
  const base = new Mesh(gl, {
    geometry: new Plane(gl, { width: 2.2, height: 1.6 }),
    program: makeProgram(gl, [34 / 255, 34 / 255, 38 / 255], CORAL, 0.0),
  });
  base.rotation.x = -Math.PI / 2;
  base.position.y = -0.52;
  base.setParent(cluster);

  return (t: number) => {
    cluster.rotation.y = 0.78 + Math.sin(t * 0.5) * 0.35;
    items.forEach(({ mesh, baseY, phase }) => {
      mesh.position.y = baseY + Math.sin(t * 1.4 + phase) * 0.12;
      mesh.rotation.y = t * 0.35;
    });
  };
}

export default function SkillCapsule3D({ variant, className = '' }: SkillCapsule3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const next = entries.some((entry) => entry.isIntersecting);
        setInView(next);
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !inView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      return;
    }

    const { gl } = renderer;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';
    container.appendChild(gl.canvas);

    let lost = false;
    let rafId = 0;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const onContextRestored = () => {
      setGeneration((g) => g + 1);
    };
    gl.canvas.addEventListener('webglcontextlost', onContextLost);
    gl.canvas.addEventListener('webglcontextrestored', onContextRestored);

    const camera = new Camera(gl, { fov: 34 });
    camera.position.set(0, 0.15, 5.1);

    const scene = new Transform();
    const root = new Transform();
    root.setParent(scene);

    const updateObjects = buildSceneObjects(gl, root, variant);

    const resize = () => {
      if (lost) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      renderer.setSize(rect.width, rect.height);
      camera.perspective({ aspect: rect.width / rect.height });
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (lost) return;
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      scene.rotation.y = pointer.x;
      scene.rotation.x = pointer.y;

      updateObjects(t);
      renderer.render({ scene, camera });
    };

    if (prefersReducedMotion) {
      updateObjects(0);
      renderer.render({ scene, camera });
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      gl.canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      if (!lost) {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };
  }, [variant, inView, generation]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative overflow-hidden rounded-full border border-[#171717]/20 bg-[#171717] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 group-hover:border-[#fc8a7d] ${className}`}
    />
  );
}
