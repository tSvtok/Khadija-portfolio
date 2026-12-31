import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  kicker: string
  title: string
  intro?: string
  align?: 'left' | 'center'
  className?: string
  titleId?: string
}

export function SectionHeading({
  kicker,
  title,
  intro,
  align = 'left',
  className,
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p className={cn('kicker', align === 'center' && 'justify-center')}>{kicker}</p>
      <h2
        id={titleId}
        className={cn(
          'display-title mt-5 text-balance text-4xl text-paper sm:text-5xl lg:text-6xl',
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            'body-copy mt-5 max-w-2xl text-pretty',
            align === 'center' && 'mx-auto',
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
