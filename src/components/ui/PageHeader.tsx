import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  kicker: string
  title: ReactNode
  intro?: string
  children?: ReactNode
  printHidden?: boolean
}

export function PageHeader({ kicker, title, intro, children, printHidden = false }: PageHeaderProps) {
  return (
    <header
      className={cn(
        'relative overflow-hidden border-b border-white/[0.06] pb-16 pt-10 sm:pb-20 sm:pt-16',
        printHidden && 'no-print',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(193,18,31,0.42) 0%, rgba(122,12,20,0.16) 42%, transparent 70%)',
        }}
      />
      <div className="container-page relative">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h1 className="display-title mt-6 max-w-4xl text-balance text-5xl text-paper sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {intro ? (
            <p className="body-copy mt-6 max-w-2xl text-pretty text-base sm:text-lg">{intro}</p>
          ) : null}
          {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </header>
  )
}
