export type Category = 'all' | 'character' | 'environment' | 'prop' | 'concept';
export type DisplayMode = 'shaded' | 'wireframe' | 'clay';

export interface MeshInfo {
  name: string;
  description: string;
  material?: string;
  polycount?: string;
}

export interface MaterialOverride {
  color?: string;
  roughness?: number;
  metalness?: number;
  opacity?: number;
  transparent?: boolean;
  map?: string;
}

export interface MaterialOverrides {
  byMesh?: Record<string, MaterialOverride>;
  transparent?: MaterialOverride;
  opaque?: MaterialOverride;
}

export interface SceneConfig {
  environment: EnvironmentPreset;
  ambientIntensity: number;
  directionalIntensity: number;
  background: boolean;
}

export type EnvironmentPreset =
  | 'apartment'
  | 'city'
  | 'dawn'
  | 'forest'
  | 'lobby'
  | 'night'
  | 'park'
  | 'studio'
  | 'sunset'
  | 'warehouse';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, 'all'>;
  thumbnail: string;
  video?: string;        // video shown as the thumbnail and played on the project page
  modelPath?: string;
  images?: string[];
  moodboard?: string[];   // reference/inspiration images
  turnaround?: string[];  // pre-3D sketches / turnaround sheets
  tags: string[];
  year: number;
  software: string[];
  meshInfo?: Record<string, MeshInfo>;
  materialOverrides?: MaterialOverrides;
  defaultScene?: Partial<SceneConfig>;
  relatedProjects?: string[];
}
