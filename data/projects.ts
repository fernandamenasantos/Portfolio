import { Project, Category } from '@/types';

export const projects: Project[] = [
  {
    id: 'escena-cafe',
    title: 'Cafe Vintage',
    description:
      'Escena completa de una cafetería de estilo vintage. Modelado en Maya, iluminación y montaje final en Blender con materiales PBR.',
    category: 'environment',
    thumbnail: '/thumbnails/Cafe.png',
    tags: ['environment', 'interior', 'cafe', 'vintage', 'PBR'],
    year: 2026,
    software: ['Maya', 'Blender'],
    relatedProjects: ['cafe-lamp', 'silla-cafe'],
  },
  {
    id: 'cafe-lamp',
    title: 'Café Lamp',
    description:
      'Lámpara de techo del proyecto de escena de café. Modelado y texturizado con materiales PBR.',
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
      'Silla de café con diseño moderno, preparada para entornos de interiores y visualización de producto.',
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
    id: 'ajolote',
    title: 'Ajolote',
    description:
      'Personaje estilizado basado en el ajolote mexicano. Modelado y texturizado con materiales PBR.',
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
      'Personaje fan-art del Pokémon Mimikyu. Modelado con atención al detalle del diseño original.',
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
  {
    id: 'sala',
    title: 'Sala',
    description:
      'Escena de sala interior con mobiliario y decoración. Modelado e iluminación completos en Blender con materiales PBR.',
    category: 'environment',
    thumbnail: '/thumbnails/Sala.jpg',
    modelPath: '/models/Sala.glb',
    tags: ['environment', 'interior', 'sala', 'PBR'],
    year: 2023,
    software: ['Blender'],
    defaultScene: {
      environment: 'apartment',
      ambientIntensity: 0.8,
      directionalIntensity: 0.4,
      background: true,
    },
  },
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

export const getProjectsByCategory = (category: Category) =>
  category === 'all' ? projects : projects.filter((p) => p.category === category);
