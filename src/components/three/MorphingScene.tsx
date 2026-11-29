import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createAllSceneLayouts } from './sceneLayouts';

interface MorphingSceneProps {
  particleCount: number;
  reducedMotion: boolean;
  isMobile: boolean;
  accentColor: string;
  secondaryColor: string;
  mode: 'light' | 'dark';
  targetSceneOverride: number | null;
  onActiveSceneChange?: (sceneIndex: number) => void;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export function MorphingScene({
  particleCount,
  reducedMotion,
  isMobile,
  accentColor,
  secondaryColor,
  mode,
  targetSceneOverride,
  onActiveSceneChange,
}: MorphingSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsMatRef = useRef<THREE.PointsMaterial>(null);
  const linesMatRef = useRef<THREE.LineBasicMaterial>(null);

  const scrollTargetRef = useRef(0);
  const scrollCurrentRef = useRef(0);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });
  const lastReportedSceneRef = useRef(0);

  const layouts = useMemo(() => createAllSceneLayouts(particleCount), [particleCount]);

  // Pre-allocated working buffers so useFrame does zero heap allocations
  const { pointsGeo, linesGeo } = useMemo(() => {
    const pGeo = new THREE.BufferGeometry();
    const initialPositions = new Float32Array(layouts[0].positions);
    pGeo.setAttribute('position', new THREE.BufferAttribute(initialPositions, 3));

    const lGeo = new THREE.BufferGeometry();
    const initialLines = new Float32Array(layouts[0].lines);
    lGeo.setAttribute('position', new THREE.BufferAttribute(initialLines, 3));

    return { pointsGeo: pGeo, linesGeo: lGeo };
  }, [layouts]);

  useEffect(() => {
    return () => {
      pointsGeo.dispose();
      linesGeo.dispose();
    };
  }, [pointsGeo, linesGeo]);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        scrollTargetRef.current = 0;
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollTargetRef.current = progress;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      mouseTargetRef.current.x = nx;
      mouseTargetRef.current.y = ny;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  // Live theme recolouring without geometry rebuild
  useEffect(() => {
    if (pointsMatRef.current) {
      pointsMatRef.current.color.set(accentColor);
    }
    if (linesMatRef.current) {
      linesMatRef.current.color.set(secondaryColor);
    }
  }, [accentColor, secondaryColor]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const dampFactor = reducedMotion ? 1 : 1 - Math.exp(-7 * clampedDelta);

    const sceneSpan = layouts.length - 1; // 4 transitions across 5 scenes
    const targetNormalized =
      targetSceneOverride !== null ? targetSceneOverride / sceneSpan : scrollTargetRef.current;

    scrollCurrentRef.current += (targetNormalized - scrollCurrentRef.current) * dampFactor;

    const scaled = scrollCurrentRef.current * sceneSpan;
    const indexA = Math.min(sceneSpan, Math.max(0, Math.floor(scaled)));
    const indexB = Math.min(sceneSpan, indexA + 1);
    const blend = smoothstep(scaled - indexA);

    const nearestScene = Math.round(scaled);
    if (nearestScene !== lastReportedSceneRef.current) {
      lastReportedSceneRef.current = nearestScene;
      onActiveSceneChange?.(nearestScene);
    }

    const posAttr = pointsGeo.getAttribute('position') as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;
    const aPos = layouts[indexA].positions;
    const bPos = layouts[indexB].positions;
    const time = reducedMotion ? 0 : state.clock.elapsedTime;

    for (let i = 0; i < posArr.length; i += 3) {
      const baseX = aPos[i] + (bPos[i] - aPos[i]) * blend;
      const baseY = aPos[i + 1] + (bPos[i + 1] - aPos[i + 1]) * blend;
      const baseZ = aPos[i + 2] + (bPos[i + 2] - aPos[i + 2]) * blend;

      if (reducedMotion) {
        posArr[i] = baseX;
        posArr[i + 1] = baseY;
        posArr[i + 2] = baseZ;
      } else {
        const phase = i * 0.037;
        posArr[i] = baseX + Math.sin(time * 0.7 + phase) * 0.035;
        posArr[i + 1] = baseY + Math.cos(time * 0.6 + phase) * 0.035;
        posArr[i + 2] = baseZ;
      }
    }
    posAttr.needsUpdate = true;

    const lineAttr = linesGeo.getAttribute('position') as THREE.BufferAttribute;
    const lineArr = lineAttr.array as Float32Array;
    const aLines = layouts[indexA].lines;
    const bLines = layouts[indexB].lines;
    for (let i = 0; i < lineArr.length; i++) {
      lineArr[i] = aLines[i] + (bLines[i] - aLines[i]) * blend;
    }
    lineAttr.needsUpdate = true;

    if (groupRef.current) {
      if (reducedMotion) {
        groupRef.current.rotation.set(0, 0, 0);
      } else {
        mouseCurrentRef.current.x +=
          (mouseTargetRef.current.x - mouseCurrentRef.current.x) * dampFactor;
        mouseCurrentRef.current.y +=
          (mouseTargetRef.current.y - mouseCurrentRef.current.y) * dampFactor;

        groupRef.current.rotation.y =
          time * 0.08 + mouseCurrentRef.current.x * 0.18 + scrollCurrentRef.current * 0.6;
        groupRef.current.rotation.x = -mouseCurrentRef.current.y * 0.12;
      }
    }
  });

  return (
    <group ref={groupRef} position={isMobile ? [0, 0.25, 0] : [0.6, 0, 0]}>
      <points geometry={pointsGeo}>
        <pointsMaterial
          ref={pointsMatRef}
          color={accentColor}
          size={isMobile ? 0.135 : mode === 'dark' ? 0.085 : 0.095}
          sizeAttenuation
          transparent
          opacity={isMobile ? 0.92 : mode === 'dark' ? 0.85 : 0.72}
          depthWrite={false}
        />
      </points>

      <lineSegments geometry={linesGeo}>
        <lineBasicMaterial
          ref={linesMatRef}
          color={secondaryColor}
          transparent
          opacity={isMobile ? 0.38 : mode === 'dark' ? 0.28 : 0.24}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
