import './styles/Projects.css'
import { projects } from '../lang/en-us';
import { motion } from 'motion/react';
import { SectionTitle } from '../components/Reveal'
import { inViewProps, revealItem, staggerContainer } from '../components/revealVariants';

function Projects() {
    return (
        <section className='projects' id='projects'>
            <SectionTitle>Projects</SectionTitle>
            <motion.div className='projects-container' variants={staggerContainer} {...inViewProps}>
                {projects.map((project) => (
                    <motion.div
                        key={project.name}
                        className='project'
                        variants={revealItem}
                        whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                    >
                        {project.image && (
                            <div className='project-image'>
                                <motion.img
                                    src={project.image}
                                    alt={project.name}
                                    variants={{
                                        hidden: { scale: 1.15 },
                                        show: { scale: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } },
                                    }}
                                />
                            </div>
                        )}
                        <div className='project-body'>
                            <h2>{project.name}</h2>
                            <p>{project.desc}</p>
                            {project.tags && (
                                <div className='project-tags'>
                                    {project.tags.map(tag => (
                                        <span key={tag} className='tag'>{tag}</span>
                                    ))}
                                </div>
                            )}
                            <a href={project.link} target='_blank' className='project-link'>
                                Visit Site →
                            </a>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default Projects;
