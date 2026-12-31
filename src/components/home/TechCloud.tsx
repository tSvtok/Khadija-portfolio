'use client'

interface Logo {
  src: string
  color: string
  label: string
  // percentage positions within the container
  top: string
  left: string
  size: string
  rotate?: string
}

const logos: Logo[] = [
  { src: '/tech/javascript.svg', color: '#F7DF1E', label: 'JavaScript', top: '8%', left: '12%', size: '22%', rotate: '-6deg' },
  { src: '/tech/typescript.svg', color: '#3178C6', label: 'TypeScript', top: '6%', left: '58%', size: '20%', rotate: '8deg' },
  { src: '/tech/react.svg', color: '#61DAFB', label: 'React', top: '30%', left: '6%', size: '26%', rotate: '-10deg' },
  { src: '/tech/nextdotjs.svg', color: '#FFFFFF', label: 'Next.js', top: '28%', left: '46%', size: '18%', rotate: '4deg' },
  { src: '/tech/nestjs.svg', color: '#E0234E', label: 'NestJS', top: '34%', left: '72%', size: '20%', rotate: '-8deg' },
  { src: '/tech/vuedotjs.svg', color: '#4FC08D', label: 'Vue.js', top: '58%', left: '18%', size: '22%', rotate: '6deg' },
  { src: '/tech/docker.svg', color: '#2496ED', label: 'Docker', top: '62%', left: '52%', size: '24%', rotate: '-4deg' },
  { src: '/tech/amazonwebservices.svg', color: '#FF9900', label: 'AWS', top: '78%', left: '32%', size: '22%', rotate: '10deg' },
]

export function TechCloud() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] sm:max-w-[25rem] lg:max-w-none">
      {logos.map((logo) => (
        <span
          key={logo.label}
          title={logo.label}
          aria-label={logo.label}
          className="absolute transition-transform duration-500 hover:scale-110"
          style={{
            top: logo.top,
            left: logo.left,
            width: logo.size,
            aspectRatio: '1 / 1',
            transform: `rotate(${logo.rotate ?? '0deg'})`,
            backgroundColor: logo.color,
            WebkitMaskImage: `url(${logo.src})`,
            maskImage: `url(${logo.src})`,
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.45))',
          }}
        />
      ))}
    </div>
  )
}