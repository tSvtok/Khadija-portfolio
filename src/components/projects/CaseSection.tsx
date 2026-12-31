import type { ReactNode } from 'react'

interface CaseSectionProps {
  index: string
  title: string
  id: string
  children: ReactNode
}

export function CaseSection({ index, title, id, children }: CaseSectionProps) {
  return (
    <section aria-labelledby={id}>
      <p className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-sakura">{index}</p>
      <h2 id={id} className="display-title mt-2 text-4xl text-paper sm:text-5xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function TodoNote({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-sakura/25 bg-sakura/[0.04] p-5">
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-sakura">À compléter</p>
      <p className="mt-2 text-sm leading-relaxed text-paper/70">{children}</p>
    </div>
  )
}
