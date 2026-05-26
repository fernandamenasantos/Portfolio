'use client';

import { useEffect, useRef, Suspense } from 'react';
import { OrbitControls, Environment, ContactShadows, Bounds, useBounds } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useViewerStore } from '@/store/viewerStore';
import InteractiveModel from './InteractiveModel';
import { MeshInfo, MaterialOverrides } from '@/types';

interface Props {
  modelPath: string;
  meshInfo?: Record<string, MeshInfo>;
  materialOverrides?: MaterialOverrides;
}

function BoundsResetter() {
  const { cameraResetKey, isLoading } = useViewerStore();
  const bounds = useBounds();

  // Manual reset button
  useEffect(() => {
    if (!cameraResetKey) return;
    bounds.refresh().fit();
  }, [cameraResetKey, bounds]);

  // Auto-fit once the model finishes loading — rAF ensures the primitive
  // is committed to the scene graph before we measure bounds
  useEffect(() => {
    if (isLoading) return;
    const id = requestAnimationFrame(() => { bounds.refresh().fit(); });
    return () => cancelAnimationFrame(id);
  }, [isLoading, bounds]);

  return null;
}

function ScreenshotHandler() {
  const { screenshotKey } = useViewerStore();
  const { gl } = useThree();
  // Capture the key at mount time so remounts (new gl) don't re-trigger old screenshots
  const mountKey = useRef(screenshotKey);

  useEffect(() => {
    if (screenshotKey <= mountKey.current) return;
    const dataURL = gl.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = 'render.png';
    a.click();
  }, [screenshotKey, gl]);
  return null;
}

export default function Scene({ modelPath, meshInfo, materialOverrides }: Props) {
  const { scene } = useViewerStore();

  return (
    <>
      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        panSpeed={0.6}
      />

      <ScreenshotHandler />

      <ambientLight intensity={scene.ambientIntensity} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={scene.directionalIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-5, 3, -5]} intensity={scene.directionalIntensity * 0.3} />

      <Environment preset={scene.environment} background={scene.background} />

      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.5}
        scale={10}
        blur={2}
        far={4}
      />

      <Bounds fit clip margin={1.2}>
        <BoundsResetter />
        <Suspense fallback={null}>
          <InteractiveModel modelPath={modelPath} meshInfo={meshInfo} materialOverrides={materialOverrides} />
        </Suspense>
      </Bounds>
    </>
  );
}
