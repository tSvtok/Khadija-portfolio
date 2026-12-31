import type { CSSProperties } from 'react'

interface StaticPetalsProps {
  animated: boolean
}

interface Petal {
  left: string
  top: string
  size: number
  duration: string
  delay: string
  driftX: string
  driftRotate: string
  rotate: string
  opacity: number
  color: string
}

const PETALS: Petal[] = [
  { left: '6%', top: '14%', size: 17, duration: '19s', delay: '-4s', driftX: '5rem', driftRotate: '240deg', rotate: '24deg', opacity: 0.5, color: '#FFB7C5' },
  { left: '16%', top: '64%', size: 12, duration: '23s', delay: '-11s', driftX: '7rem', driftRotate: '300deg', rotate: '-34deg', opacity: 0.38, color: '#FFD7DF' },
  { left: '29%', top: '28%', size: 9, duration: '17s', delay: '-7s', driftX: '4rem', driftRotate: '210deg', rotate: '70deg', opacity: 0.32, color: '#FFB7C5' },
  { left: '44%', top: '78%', size: 14, duration: '21s', delay: '-2s', driftX: '6rem', driftRotate: '280deg', rotate: '-12deg', opacity: 0.34, color: '#F58FA4' },
  { left: '58%', top: '10%', size: 11, duration: '25s', delay: '-15s', driftX: '8rem', driftRotate: '330deg', rotate: '42deg', opacity: 0.36, color: '#FFD7DF' },
  { left: '71%', top: '52%', size: 19, duration: '20s', delay: '-9s', driftX: '5rem', driftRotate: '250deg', rotate: '-48deg', opacity: 0.42, color: '#FFB7C5' },
  { left: '83%', top: '22%', size: 12, duration: '24s', delay: '-5s', driftX: '7rem', driftRotate: '290deg', rotate: '18deg', opacity: 0.36, color: '#F58FA4' },
  { left: '92%', top: '70%', size: 15, duration: '18s', delay: '-13s', driftX: '4rem', driftRotate: '220deg', rotate: '-28deg', opacity: 0.34, color: '#FFB7C5' },
  { left: '37%', top: '46%', size: 8, duration: '26s', delay: '-17s', driftX: '9rem', driftRotate: '340deg', rotate: '60deg', opacity: 0.28, color: '#FFD7DF' },
]

/**
 * Fallback sans WebGL : pétales SVG.
 * Avec mouvement réduit, les pétales restent fixes et ne consomment aucune animation.
 */
export function StaticPetals({ animated }: StaticPetalsProps) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((petal, index) => {
        const animatedStyle = {
          left: petal.left,
          width: petal.size,
          '--petal-duration': petal.duration,
          '--petal-delay': petal.delay,
          '--drift-x': petal.driftX,
          '--drift-r': petal.driftRotate,
          opacity: petal.opacity,
        } as CSSProperties

        const staticStyle: CSSProperties = {
          left: petal.left,
          top: petal.top,
          width: petal.size,
          opacity: petal.opacity,
          transform: `rotate(${petal.rotate})`,
        }

        return (
          <span
            key={index}
            className={animated ? 'petal-static absolute top-0 block' : 'absolute block'}
            style={animated ? animatedStyle : staticStyle}
          >
            <svg viewBox="0 0 24 28" className="h-auto w-full" aria-hidden="true">
              <path
                d="M12 1.5c3.1 2.2 6.2 5.2 6.8 9.7.6 4.7-2.6 9.6-6.8 15.3-4.2-5.7-7.4-10.6-6.8-15.3C5.8 6.7 8.9 3.7 12 1.5Z"
                fill={petal.color}
              />
              <path
                d="M12 6.5v13"
                stroke="rgba(10,10,15,0.28)"
                strokeWidth="0.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
        )
      })}
    </div>
  )
}
