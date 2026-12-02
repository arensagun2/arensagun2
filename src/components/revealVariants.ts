import type { Variants } from 'motion/react'

export const spring = { type: 'spring', stiffness: 260, damping: 24 } as const

/** Container that staggers its children (using revealItem) in when scrolled into view. */
export const staggerContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

export const revealItem: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.97, filter: 'blur(4px)' },
    show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: spring },
}

export const inViewProps = {
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount: 0.15 },
} as const
