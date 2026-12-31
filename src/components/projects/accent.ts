import type { ProjectAccent } from '@/data/projects'

export const accentMap: Record<
  ProjectAccent,
  { hex: string; soft: string; wash: string }
> = {
  crimson: {
    hex: '#C1121F',
    soft: '#FF8D9A',
    wash: 'rgba(193, 18, 31, 0.3)',
  },
  sakura: {
    hex: '#C94F70',
    soft: '#FFB7C5',
    wash: 'rgba(201, 79, 112, 0.28)',
  },
  ember: {
    hex: '#A81C2B',
    soft: '#FF9A8A',
    wash: 'rgba(168, 28, 43, 0.3)',
  },
  moon: {
    hex: '#8E1622',
    soft: '#F3A0B4',
    wash: 'rgba(142, 22, 34, 0.3)',
  },
}
