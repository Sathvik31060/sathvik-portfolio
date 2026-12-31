import { motion } from 'framer-motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] uppercase text-sky-400/90 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="text-slate-500">{index}</span>
        <span className="h-px w-7 bg-gradient-to-r from-sky-400/80 to-violet-400/60" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
