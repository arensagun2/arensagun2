import './styles/Experience.css'
import { experience } from '../lang/en-us'
import { motion } from 'motion/react'
import { SectionTitle } from '../components/Reveal'
import { inViewProps, revealItem, staggerContainer } from '../components/revealVariants'

function Experience() {
    return (
        <section className='experience' id='experience'>
            <SectionTitle>Experience</SectionTitle>
            <motion.div className='experience-list' variants={staggerContainer} {...inViewProps}>
                {experience.map((job, i) => (
                    <motion.div key={i} className='experience-card' variants={revealItem}>
                        <div className='experience-header'>
                            <div className='experience-meta'>
                                <span className='experience-role'>{job.role}</span>
                                <span className='experience-company'>{job.company} · {job.location}</span>
                            </div>
                            <span className='experience-period'>{job.period}</span>
                        </div>
                        <motion.ul
                            className='experience-bullets'
                            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } } }}
                        >
                            {job.bullets.map((b, j) => (
                                <motion.li
                                    key={j}
                                    variants={{
                                        hidden: { opacity: 0, x: -12 },
                                        show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
                                    }}
                                >
                                    {b}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default Experience
