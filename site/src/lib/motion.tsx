import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode, ElementType } from 'react'

/**
 * Motion primitives.
 *
 * Design rule (spec §7.8, rule 1): CONTENT IS NEVER HIDDEN PENDING ANIMATION.
 *
 * The audit confirmed two cards on the previous site permanently stuck at
 * `opacity: 0` because a scroll-reveal animation never fired: content that
 * was published but could not be seen by any visitor.
 *
 * These primitives therefore animate only a small translate and a partial
 * opacity floor (never below 0.4 as an authored state), and they use
 * `whileInView` with `once: true` plus a generous rootMargin so the reveal
 * fires early. If JavaScript fails entirely, Framer Motion never mounts and
 * the DOM renders at its natural full-opacity state.
 */

const EASE_OUT = [0.16, 1, 0.3, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0.4, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
}

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
}

type RevealProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  delay?: number
}

/** Single element reveal. Degrades to fully visible with reduced motion. */
export function Reveal({ children, className, as = 'div', delay = 0 }: RevealProps) {
  const reduced = useReducedMotion()
  const MotionTag = motion(as as ElementType)

  if (reduced) {
    const Tag = as as ElementType
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={{
        hidden: { opacity: 0.4, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT, delay } },
      }}
    >
      {children}
    </MotionTag>
  )
}

/** Staggered group. Children should be <RevealItem>. */
export function RevealGroup({ children, className, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion()
  const MotionTag = motion(as as ElementType)

  if (reduced) {
    const Tag = as as ElementType
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={stagger}
    >
      {children}
    </MotionTag>
  )
}

export function RevealItem({ children, className, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion()
  const MotionTag = motion(as as ElementType)

  if (reduced) {
    const Tag = as as ElementType
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag className={className} variants={fadeUp}>
      {children}
    </MotionTag>
  )
}
