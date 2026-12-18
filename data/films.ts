import type { Film } from '@/types';

// Short films. Videos live in /public/films — keep each file well under 100 MB
// (1080p H.264, ~1 Mbps) so it can be committed and streams quickly.
export const films: Film[] = [
  {
    id: 'pablo',
    title: 'Pablo',
    logline: 'Animated short',
    description:
      'A team-made animated short. I was part of the production team as co-producer.',
    video: '/films/Pablo.mp4',
    poster: '/films/Pablo.jpg',
    year: 2026,
    roles: ['Co-producer'],
  },
  {
    id: 'el-demonio-rosa',
    title: 'El Demonio Rosa',
    logline: 'Short film',
    description:
      'Short film made as a final project. I wore many hats on this one: producer, 3D modeling and VFX.',
    video: '/films/DemonioRosa.mp4',
    poster: '/films/DemonioRosa.jpg',
    year: 2026,
    roles: ['Producer', '3D Modeling', 'VFX'],
  },
];
