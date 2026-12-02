import './styles/AboutMe.css'
import { aboutMe } from '../lang/en-us';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/Reveal';

const words = aboutMe.trim().split(/\s+/);

function AboutMe() {
    return (
        <section className='about-me' id='about'>
            <SectionTitle>About Me</SectionTitle>
            <motion.p
                initial='hidden'
                whileInView='show'
                viewport={{ once: true, amount: 0.3 }}
                variants={{ show: { transition: { staggerChildren: 0.012, delayChildren: 0.2 } } }}
            >
                {words.map((word, i) => (
                    <motion.span
                        key={i}
                        className='about-word'
                        variants={{
                            hidden: { opacity: 0, y: 8, filter: 'blur(4px)' },
                            show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4 } },
                        }}
                    >
                        {word}{' '}
                    </motion.span>
                ))}
            </motion.p>
        </section>
    )
}

export default AboutMe;
