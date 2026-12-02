import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { spring } from './revealVariants'

/** Section heading that slides in from the left with an accent bar sweeping under it. */
export function SectionTitle({ children }: { children: ReactNode }) {
    return (
        <motion.h1
            className='section-title'
            initial='hidden'
            whileInView='show'
            viewport={{ once: true, amount: 0.8 }}
            variants={{
                hidden: { opacity: 0, x: -32, filter: 'blur(6px)' },
                show: { opacity: 1, x: 0, filter: 'blur(0px)', transition: spring },
            }}
        >
            {children}
            <motion.span
                className='section-title-bar'
                aria-hidden
                variants={{
                    hidden: { scaleX: 0 },
                    show: { scaleX: 1, transition: { ...spring, delay: 0.15 } },
                }}
            />
        </motion.h1>
    )
}
