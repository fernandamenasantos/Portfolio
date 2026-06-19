import { Project, Category } from '@/types';

export const projects: Project[] = [
  {
    id: 'escena-cafe',
    title: 'Cafe Vintage',
    description:
      'A full vintage-style café environment, built from a modular kit of game-ready props. Hard-surface and organic modeling in Maya, with lighting, final assembly and PBR materials in Blender.',
    category: 'environment',
    thumbnail: '/thumbnails/Cafe.png',
    video: '/thumbnails/CafeVintage.mp4',
    tags: ['environment', 'interior', 'cafe', 'stylized', 'game-ready', 'PBR'],
    year: 2026,
    software: ['Maya', 'Blender'],
    relatedProjects: ['cafe-lamp', 'silla-cafe', 'aires', 'ducto-cafe', 'mesa-cafe', 'puerta-cafe', 'pipe-cafe', 'barda-cafe', 'macetas-cafe'],
  },
  {
    id: 'cafe-lamp',
    title: 'Café Lamp',
    description:
      'Ceiling lamp from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/cafe-lamp.jpg',
    modelPath: '/models/cafe-lamp.glb',
    tags: ['prop', 'interior', 'cafe', 'lighting'],
    year: 2026,
    software: ['Blender'],
    meshInfo: {
      'Lampara1.005': {
        name: 'Lámpara',
        description: 'Cuerpo principal de la lámpara.',
        material: 'Metal PBR',
      },
      'Base1.005': {
        name: 'Base',
        description: 'Base de soporte inferior.',
        material: 'Metal PBR',
      },
      'CristalAlto21.005': {
        name: 'Cristal',
        description: 'Bulbo de vidrio principal.',
        material: 'Glass',
      },
      'DetallesCristal1.005': {
        name: 'Detalles cristal',
        description: 'Elementos decorativos de vidrio.',
        material: 'Glass',
      },
      'Detalle.005': {
        name: 'Detalle',
        description: 'Accesorio decorativo metálico.',
        material: 'Metal PBR',
      },
      'EspiralSup1.005': {
        name: 'Espiral superior',
        description: 'Espiral decorativa superior.',
        material: 'Metal PBR',
      },
      'EspiralInf1.005': {
        name: 'Espiral inferior',
        description: 'Espiral decorativa inferior.',
        material: 'Metal PBR',
      },
      'EspiralPeq1.005': {
        name: 'Espiral pequeña',
        description: 'Espiral de detalle intermedia.',
        material: 'Metal PBR',
      },
    },
    materialOverrides: {
      byMesh: {
        'Lampara1005':    { color: '#111111', roughness: 0.3, metalness: 0.9 },

        'Detalle005':     { color: '#111111', roughness: 0.3, metalness: 0.9 },
        'EspiralSup1005': { color: '#111111', roughness: 0.3, metalness: 0.9 },
        'EspiralInf1005': { color: '#111111', roughness: 0.3, metalness: 0.9 },
        'EspiralPeq1005': { color: '#111111', roughness: 0.3, metalness: 0.9 },
        'CristalAlto21005':   { color: '#a8d8f0', roughness: 0.05, metalness: 0, opacity: 0.45, transparent: true },
        'DetallesCristal1005':{ color: '#111111', roughness: 0.3, metalness: 0.9 },
      },
    },
    // Add your reference images here.
    // turnaround: front/side/back sketches or renders before the 3D model.
    // moodboard: inspiration images, color palettes, reference photos.
    turnaround: [
      // '/references/cafe-lamp-front.jpg',
      // '/references/cafe-lamp-side.jpg',
      // '/references/cafe-lamp-back.jpg',
    ],
    moodboard: [
      // '/references/cafe-lamp-ref-1.jpg',
      // '/references/cafe-lamp-ref-2.jpg',
    ],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'silla-cafe',
    title: 'Silla Café',
    description:
      'Modern café chair, built game-ready for interior environments and product visualization.',
    category: 'prop',
    thumbnail: '/thumbnails/silla-cafe.jpg',
    modelPath: '/models/silla-cafe.glb',
    tags: ['prop', 'furniture', 'interior', 'seating'],
    year: 2026,
    software: ['Blender'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.6,
      directionalIntensity: 1.2,
    },
  },
  {
    id: 'aires',
    title: 'Aires',
    description:
      'Air-conditioning units from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/Aire.jpg',
    modelPath: '/models/Aires.glb',
    tags: ['prop', 'interior', 'cafe', 'industrial', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'ducto-cafe',
    title: 'Ducto',
    description:
      'Ventilation duct from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/Ducto.jpg',
    modelPath: '/models/Ducto.glb',
    tags: ['prop', 'interior', 'cafe', 'industrial', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'mesa-cafe',
    title: 'Mesa Café',
    description:
      'Table from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/mesa.jpg',
    modelPath: '/models/Mesa.glb',
    tags: ['prop', 'furniture', 'interior', 'cafe', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    materialOverrides: {
      byMesh: {
        'CentroMosaicoMesa': {
          map: '/thumbnails/Mosaico.jpg',
          roughness: 0.05,
          metalness: 0.0,
          opacity: 0.82,
          transparent: true,
        },
      },
    },
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.6,
      directionalIntensity: 1.2,
    },
  },
  {
    id: 'puerta-cafe',
    title: 'Puerta Café',
    description:
      'Door from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/puerta.jpg',
    modelPath: '/models/Puerta.glb',
    tags: ['prop', 'interior', 'cafe', 'architecture', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    materialOverrides: {
      byMesh: {
        'MaderaPuerta':         { color: '#033B00', roughness: 0.75, metalness: 0.0 },
        'EstructuraPuerta':     { color: '#8B6035', roughness: 0.88, metalness: 0.0 },
        'VentanaSuperiorPuerta':{ color: '#a8d8f0', roughness: 0.05, metalness: 0.0, opacity: 0.4, transparent: true },
      },
    },
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'pipe-cafe',
    title: 'Pipe',
    description:
      'Piping from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/Pipe.jpg',
    modelPath: '/models/Pipe.glb',
    tags: ['prop', 'interior', 'cafe', 'industrial', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'barda-cafe',
    title: 'Barda',
    description:
      'Boundary wall from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/Barda.jpg',
    modelPath: '/models/Barda.glb',
    tags: ['prop', 'interior', 'cafe', 'architecture', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.5,
      directionalIntensity: 1.0,
    },
  },
  {
    id: 'macetas-cafe',
    title: 'Macetas Café',
    description:
      'Decorative planters from the café environment set. Modeled and textured with PBR materials.',
    category: 'prop',
    thumbnail: '/thumbnails/Macetas.jpg',
    modelPath: '/models/Macetas.glb',
    tags: ['prop', 'interior', 'cafe', 'decoration', 'PBR'],
    year: 2026,
    software: ['Blender'],
    relatedProjects: ['escena-cafe'],
    materialOverrides: {
      byMesh: {
        'MacetaModelo3TiendaFrente1': { color: '#9D9D9D', roughness: 0.15, metalness: 0.0 },
        'MacetaModelo2Frente':        { color: '#C46752', roughness: 0.85, metalness: 0.0 },
        'MacetaModelo2Frente001':     { color: '#9D9D9D', roughness: 0.15, metalness: 0.0 },
        'MacetaModelo1TiendaFrente':  { color: '#888888', roughness: 0.55, metalness: 0.0 },
      },
    },
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.6,
      directionalIntensity: 1.2,
    },
  },
  {
    id: 'ajolote',
    title: 'Ajolote',
    description:
      'Stylized creature based on the Mexican axolotl. Modeled and textured with PBR materials.',
    category: 'character',
    thumbnail: '/thumbnails/Ajolote.jpg',
    modelPath: '/models/Ajolote.glb',
    tags: ['character', 'stylized', 'creature', 'mexican'],
    year: 2025,
    software: ['Blender'],
    defaultScene: {
      environment: 'studio',
      ambientIntensity: 0.6,
      directionalIntensity: 1.2,
    },
  },
  {
    id: 'mimikyu',
    title: 'Mimikyu',
    description:
      'Fan-art character of the Pokémon Mimikyu. Modeled with close attention to the original stylized design.',
    category: 'character',
    thumbnail: '/thumbnails/Mimikyu.jpg',
    modelPath: '/models/Mimikyu.glb',
    tags: ['character', 'fanart', 'pokemon', 'stylized'],
    year: 2025,
    software: ['Blender'],
    defaultScene: {
      environment: 'sunset',
      ambientIntensity: 0.5,
      directionalIntensity: 0.9,
    },
  },
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

export const getProjectsByCategory = (category: Category) =>
  category === 'all' ? projects : projects.filter((p) => p.category === category);
