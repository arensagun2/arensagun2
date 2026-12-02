import './styles/Skills.css'
import { skills } from '../lang/en-us'
import { motion, useSpring } from 'motion/react'
import { SectionTitle } from '../components/Reveal'
import { inViewProps, revealItem, staggerContainer } from '../components/revealVariants'
import { useRef, type CSSProperties } from 'react'
import { IconType } from 'react-icons'
import {
    SiJavascript, SiTypescript, SiPython, SiCplusplus,
    SiHtml5, SiReact, SiAngular, SiNextdotjs, SiVite,
    SiFlutter, SiFlask, SiDotnet, SiGit, SiFirebase, SiDocker,
    SiHeroku, SiMysql, SiDiscord, SiRacket, SiLua, SiSnowflake, SiYaml
} from 'react-icons/si'
import { FaJava, FaAws } from 'react-icons/fa'
import { TbBrandCSharp, TbBrandCss3, TbSql } from 'react-icons/tb'
import { VscAzureDevops, VscAzure } from 'react-icons/vsc'
import { Icon as IconifyIcon } from '@iconify/react'
import powerBiIcon from '@iconify-icons/logos/microsoft-power-bi'
import microsoftFabricIcon from '../assets/microsoftFabricIcon'

const PowerBiIcon: IconType = ({ className, style }) => <IconifyIcon icon={powerBiIcon} className={className} style={style} />
const FabricIcon: IconType = ({ className, style }) => <IconifyIcon icon={microsoftFabricIcon} className={className} style={style} />

const colorMap: Record<string, string> = {
    'JavaScript':   '#F7DF1E',
    'TypeScript':   '#3178C6',
    'Python':       '#3776AB',
    'Java':         '#ED8B00',
    'C/C++':        '#00599C',
    'C#':           '#9B4993',
    'HTML':         '#E34F26',
    'CSS':          '#1572B6',
    'Racket':       '#9F1D20',
    'Lua':          '#2C2D72',
    'React':        '#61DAFB',
    'Angular':      '#DD0031',
    'NextJS':       'var(--text-strong)',
    'ViteJS':       '#646CFF',
    'Flutter':      '#02569B',
    'Flask':        'var(--text-strong)',
    'ASP.NET':      '#512BD4',
    'Git':          '#F05032',
    'Firebase':     '#FFCA28',
    'Azure DevOps': '#0078D4',
    'YAML Pipelines': '#CB171E',
    'Azure Data Factory': '#0078D4',
    'Azure Functions': '#0078D4',
    'Docker':       '#2496ED',
    'Heroku':       '#430098',
    'AWS':          '#FF9900',
    'MySQL':        '#4479A1',
    'SQL Server':   '#CC2927',
    'Snowflake':    '#29B5E8',
    'Discord API':  '#5865F2',
    'Power BI':     '#F2C811',
    'Microsoft Fabric': '#239C87',
}

/** Lighter versions of brand colours that are too dark to see on the dark theme. */
const darkColorMap: Record<string, string> = {
    'Lua':          '#7B7DE0',
    'Heroku':       '#A47BF0',
    'ASP.NET':      '#8F72F5',
    'MySQL':        '#6FA8D6',
    'C/C++':        '#3D8FD9',
    'Flutter':      '#3D9BE0',
}

const iconMap: Record<string, IconType> = {
    'JavaScript':   SiJavascript,
    'TypeScript':   SiTypescript,
    'Python':       SiPython,
    'Java':         FaJava,
    'C/C++':        SiCplusplus,
    'C#':           TbBrandCSharp,
    'HTML':         SiHtml5,
    'CSS':          TbBrandCss3,
    'Racket':       SiRacket,
    'Lua':          SiLua,
    'React':        SiReact,
    'Angular':      SiAngular,
    'NextJS':       SiNextdotjs,
    'ViteJS':       SiVite,
    'Flutter':      SiFlutter,
    'Flask':        SiFlask,
    'ASP.NET':      SiDotnet,
    'Git':          SiGit,
    'Firebase':     SiFirebase,
    'Azure DevOps': VscAzureDevops,
    'YAML Pipelines': SiYaml,
    'Azure Data Factory': VscAzure,
    'Azure Functions': VscAzure,
    'Docker':       SiDocker,
    'Heroku':       SiHeroku,
    'AWS':          FaAws,
    'Power BI':     PowerBiIcon,
    'Microsoft Fabric': FabricIcon,
    'MySQL':        SiMysql,
    'SQL Server':   TbSql,
    'Snowflake':    SiSnowflake,
    'Discord API':  SiDiscord,
}

const tiltSpring = { stiffness: 300, damping: 20 }

function SkillPill({ item, Icon }: { item: string; Icon: IconType | undefined }) {
    const ref = useRef<HTMLSpanElement>(null)
    const rotateX = useSpring(0, tiltSpring)
    const rotateY = useSpring(0, tiltSpring)
    const brand = colorMap[item] ?? 'var(--accent)'

    const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
        const el = ref.current
        // Tilt and spotlight follow a mouse only; on touch screens a tap shouldn't leave the badge tilted
        if (!el || e.pointerType !== 'mouse') return
        const { left, top, width, height } = el.getBoundingClientRect()
        const px = e.clientX - left
        const py = e.clientY - top
        rotateY.set(((px - width / 2) / (width / 2)) * 12)
        rotateX.set(-((py - height / 2) / (height / 2)) * 12)
        // Position of the brand-coloured spotlight that follows the cursor
        el.style.setProperty('--mx', `${px}px`)
        el.style.setProperty('--my', `${py}px`)
    }

    const handlePointerLeave = () => {
        rotateX.set(0)
        rotateY.set(0)
    }

    return (
        <motion.span
            ref={ref}
            className={`skill-pill${Icon ? '' : ' skill-pill--text'}`}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 500,
                '--brand': brand,
                '--icon': colorMap[item],
                '--icon-dark': darkColorMap[item] ?? colorMap[item],
            } as CSSProperties}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial='rest'
            animate='rest'
            whileHover='hover'
            variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        >
            <span className='skill-spotlight' aria-hidden />
            {Icon && (
                <motion.span
                    className='skill-icon-wrap'
                    variants={{
                        rest: { y: 0, scale: 1, rotate: 0 },
                        hover: { y: -3, scale: 1.2, rotate: -8 },
                    }}
                    transition={{ type: 'spring', stiffness: 500, damping: 10 }}
                >
                    <Icon className='skill-icon' />
                </motion.span>
            )}
            <span className='skill-label'>{item}</span>
        </motion.span>
    )
}

function Skills() {
    return (
        <section className='skills' id='skills'>
            <SectionTitle>Skills</SectionTitle>
            <motion.div className='skills-grid' variants={staggerContainer} {...inViewProps}>
                {skills.map((group) => (
                    <motion.div
                        key={group.category}
                        className='skill-card'
                        variants={revealItem}
                    >
                        <h3>{group.category}</h3>
                        <motion.div
                            className={`skill-items${group.items.some(i => iconMap[i]) ? '' : ' skill-items--text'}`}
                            variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } } }}
                        >
                            {group.items.map(item => (
                                <motion.span
                                    key={item}
                                    className='skill-pill-wrap'
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.6, y: 10 },
                                        show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 400, damping: 18 } },
                                    }}
                                >
                                    <SkillPill item={item} Icon={iconMap[item]} />
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default Skills
