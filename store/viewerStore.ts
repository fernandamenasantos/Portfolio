import { create } from 'zustand';
import { SceneConfig, MeshInfo, EnvironmentPreset, DisplayMode } from '@/types';

interface SelectedMesh {
  name: string;
  info: MeshInfo | null;
  position: { x: number; y: number };
}

export type ShadingMode = 'soft' | 'hard';

export interface ModelStats {
  triangles: number;
  vertices: number;
  materials: number;
  meshes: number;
}

interface ViewerState {
  scene: SceneConfig;
  selectedMesh: SelectedMesh | null;
  hoveredMesh: string | null;
  isolatedMesh: string | null;   // name of the mesh currently isolated (others hidden)
  isLoading: boolean;
  displayMode: DisplayMode;
  shadingMode: ShadingMode;
  modelStats: ModelStats | null;   // tri/vert/material counts computed from the loaded GLB
  cameraResetKey: number;
  screenshotKey: number;

  setEnvironment: (env: EnvironmentPreset) => void;
  setAmbientIntensity: (v: number) => void;
  setDirectionalIntensity: (v: number) => void;
  toggleBackground: () => void;
  setSelectedMesh: (mesh: SelectedMesh | null) => void;
  setHoveredMesh: (name: string | null) => void;
  setIsolatedMesh: (name: string | null) => void;
  setLoading: (v: boolean) => void;
  applySceneConfig: (config: Partial<SceneConfig>) => void;
  setDisplayMode: (mode: DisplayMode) => void;
  setShadingMode: (mode: ShadingMode) => void;
  setModelStats: (stats: ModelStats | null) => void;
  requestCameraReset: () => void;
  requestScreenshot: () => void;
}

export const useViewerStore = create<ViewerState>((set) => ({
  scene: {
    environment: 'studio',
    ambientIntensity: 0.5,
    directionalIntensity: 1.0,
    background: false,
  },
  selectedMesh: null,
  hoveredMesh: null,
  isolatedMesh: null,
  isLoading: true,
  displayMode: 'shaded',
  shadingMode: 'soft',
  modelStats: null,
  cameraResetKey: 0,
  screenshotKey: 0,

  setEnvironment: (environment) =>
    set((s) => ({ scene: { ...s.scene, environment } })),

  setAmbientIntensity: (ambientIntensity) =>
    set((s) => ({ scene: { ...s.scene, ambientIntensity } })),

  setDirectionalIntensity: (directionalIntensity) =>
    set((s) => ({ scene: { ...s.scene, directionalIntensity } })),

  toggleBackground: () =>
    set((s) => ({ scene: { ...s.scene, background: !s.scene.background } })),

  setSelectedMesh: (selectedMesh) => set({ selectedMesh }),

  setHoveredMesh: (hoveredMesh) => set({ hoveredMesh }),

  setIsolatedMesh: (isolatedMesh) => set({ isolatedMesh }),

  setLoading: (isLoading) => set({ isLoading }),

  applySceneConfig: (config) =>
    set((s) => ({ scene: { ...s.scene, ...config } })),

  setDisplayMode: (displayMode) => set({ displayMode }),

  setShadingMode: (shadingMode) => set({ shadingMode }),

  setModelStats: (modelStats) => set({ modelStats }),

  requestCameraReset: () => set((s) => ({ cameraResetKey: s.cameraResetKey + 1 })),
  requestScreenshot: () => set((s) => ({ screenshotKey: s.screenshotKey + 1 })),
}));
