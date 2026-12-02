import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa6'
import { nickname } from '../lang/en-us'
import './styles/Nav.css'

const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
]

const spring = { type: 'spring', stiffness: 380, damping: 32 } as const

function useMediaQuery(query: string) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
    useEffect(() => {
        const mql = window.matchMedia(query)
        const onChange = () => setMatches(mql.matches)
        mql.addEventListener('change', onChange)
        return () => mql.removeEventListener('change', onChange)
    }, [query])
    return matches
}

/** True once the user has scrolled past most of the header. */
function useScrolledPastHeader() {
    const [past, setPast] = useState(false)
    useEffect(() => {
        const onScroll = () => {
            const header = document.getElementById('home')
            const threshold = header ? header.offsetTop + header.offsetHeight * 0.6 : 300
            setPast(window.scrollY > threshold)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [])
    return past
}

/**
 * The section being read: the last one whose top has passed a line 35% down the
 * viewport. Short sections (like About Me) are picked up as soon as they reach
 * that line, and the last section wins once the page is scrolled to the bottom.
 */
function useActiveSection(ids: string[]) {
    const [active, setActive] = useState<string | null>(null)
    useEffect(() => {
        const onScroll = () => {
            const line = window.innerHeight * 0.35
            let current: string | null = null
            for (const id of ids) {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= line) current = id
            }
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            if (atBottom) current = ids[ids.length - 1]
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [ids])
    return active
}

function scrollToTop() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

const sectionIds = navItems.map((n) => n.id)

export default function Nav() {
    const scrolled = useScrolledPastHeader()
    const active = useActiveSection(sectionIds)
    const wide = useMediaQuery('(min-width: 1200px)')
    const mode = scrolled ? 'side' : 'top'

    return (
        <LayoutGroup>
            <AnimatePresence mode='popLayout'>
                {mode === 'top' ? (
                    <motion.nav
                        key='top'
                        className='site-nav site-nav--top'
                        aria-label='Main'
                        initial={{ y: -80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1, transition: { ...spring, delay: 0.1 } }}
                        exit={{ y: -80, opacity: 0, transition: { duration: 0.25 } }}
                    >
                        <a href='#home' className='nav-brand'>{nickname}<span>.</span></a>
                        <ul>
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <motion.a
                                        href={`#${item.id}`}
                                        layoutId={wide ? `nav-${item.id}` : undefined}
                                        transition={spring}
                                        className='nav-link'
                                    >
                                        {item.label}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </motion.nav>
                ) : (
                    <motion.nav
                        key='side'
                        className={`site-nav site-nav--side ${wide ? '' : 'site-nav--dots'}`}
                        aria-label='Table of contents'
                        initial={{ opacity: 0, x: wide ? 0 : 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: wide ? 0 : 24 }}
                        transition={spring}
                    >
                        {wide && (
                            <motion.span
                                className='toc-heading'
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                            >
                                On this page
                            </motion.span>
                        )}
                        <ul>
                            {navItems.map((item) => {
                                const isActive = active === item.id
                                return (
                                    <li key={item.id}>
                                        <a
                                            href={`#${item.id}`}
                                            className={`toc-link ${isActive ? 'is-active' : ''}`}
                                            aria-current={isActive ? 'true' : undefined}
                                            title={item.label}
                                        >
                                            <span className='toc-marker'>
                                                {isActive && (
                                                    <motion.span
                                                        layoutId='toc-active'
                                                        className='toc-marker-fill'
                                                        transition={spring}
                                                    />
                                                )}
                                            </span>
                                            {wide && (
                                                <motion.span
                                                    layoutId={`nav-${item.id}`}
                                                    transition={spring}
                                                    className='toc-label'
                                                >
                                                    {item.label}
                                                </motion.span>
                                            )}
                                        </a>
                                    </li>
                                )
                            })}
                        </ul>
                        <motion.button
                            type='button'
                            className='toc-top'
                            onClick={scrollToTop}
                            aria-label='Back to top'
                            title='Back to top'
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.92 }}
                        >
                            <FaArrowUp />
                            {wide && <span>Back to top</span>}
                        </motion.button>
                    </motion.nav>
                )}
            </AnimatePresence>
        </LayoutGroup>
    )
}
