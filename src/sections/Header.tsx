import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { fullname, socialLinks, occupations } from '../lang/en-us'
import { AnimatePresence, motion } from 'motion/react'
import './styles/Header.css'
import myPic from '../assets/myPicCrop.jpg'
import { useEffect, useState } from 'react'
import { FaChevronDown } from 'react-icons/fa6'

const ease = [0.22, 1, 0.36, 1] as const
const wordUp = {
    hidden: { y: '110%', opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease } },
}

/** A word that rises out of a clipped line. */
function Word({ children }: { children: React.ReactNode }) {
    return (
        <span className='word-mask'>
            <motion.span className='word' variants={wordUp}>{children}</motion.span>
        </span>
    )
}

export default function Header() {
    const [i, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % occupations.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div className='header-box header' id='home'>
            <div className='content'>
                <div className='information'>
                    <div className='text'>
                        <motion.h1
                            className='name'
                            initial='hidden'
                            animate='show'
                            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }}
                        >
                            <Word>Hi!</Word>{' '}
                            <motion.span
                                className='wave'
                                aria-hidden
                                variants={{
                                    hidden: { opacity: 0, scale: 0 },
                                    show: {
                                        opacity: 1,
                                        scale: 1,
                                        rotate: [0, 18, -8, 18, -4, 10, 0],
                                        transition: { duration: 1.4, ease: 'easeInOut' },
                                    },
                                }}
                            >👋</motion.span>
                            <br />
                            <Word>I'm</Word>{' '}
                            <motion.span
                                className='fullname'
                                variants={{
                                    hidden: { clipPath: 'inset(0 100% 0 0)', y: 12 },
                                    show: {
                                        clipPath: 'inset(0 0% 0 0)',
                                        y: 0,
                                        transition: { duration: 0.9, ease },
                                    },
                                }}
                            >
                                {fullname}.
                            </motion.span>
                        </motion.h1>
                        <motion.h3
                            className='sub'
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.1, ease }}
                        >I am a
                            <span className='occupation'>
                                <AnimatePresence mode='popLayout' initial={false}>
                                    <motion.span
                                        key={occupations[i]}
                                        initial={{ y: '-120%', opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: '120%', opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } }}
                                        transition={{ type: 'spring', stiffness: 420, damping: 12, mass: 0.8 }}
                                    >
                                        {occupations[i]}
                                    </motion.span>
                                </AnimatePresence>
                            </span>
                        </motion.h3>
                    </div>
                    <motion.div
                        className='me-stage'
                        initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.4 }}
                    >
                        <div className='me-glow' aria-hidden />
                        <motion.div
                            className='me-float'
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                        >
                            <motion.div
                                className='me-wrap'
                                initial='rest'
                                animate='rest'
                                whileHover='hover'
                                whileTap='tap'
                                variants={{
                                    rest: { scale: 1 },
                                    hover: { scale: 1.04 },
                                    tap: { scale: 0.97 },
                                }}
                                transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                            >
                                <span className='me-ring' aria-hidden />
                                <motion.img
                                    src={myPic}
                                    alt={`Photo of ${fullname}`}
                                    className='me'
                                    variants={{
                                        rest: { scale: 1 },
                                        hover: { scale: 1.08 },
                                        tap: { scale: 1.02 },
                                    }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                                />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
                
                <motion.div
                    className='social-icons'
                    initial='hidden'
                    animate='show'
                    variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.3 } } }}
                >
                    {socialLinks.map((link) => {
                        return (
                            <motion.a
                                variants={{
                                    hidden: { opacity: 0, y: 16 },
                                    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 18 } },
                                }}
                                whileHover={{ y: -5 }}
                                href={link.link}
                                target='_blank'
                                rel='noreferrer'
                                aria-label={link.name}
                                title={link.name}
                                key={link.name}
                            >
                                <FontAwesomeIcon 
                                    icon={link.icon} 
                                    className='icon' 
                                    size='4x'
                                />
                            </motion.a>
                        );
                    })}
                </motion.div>
            </div>

            <motion.a
                href='#about'
                className='scroll-cue'
                aria-label='Scroll to About Me'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
            >
                Scroll
                <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <FaChevronDown />
                </motion.span>
            </motion.a>
        </div>
    )
}
