import './styles/Contact.css'
import { contact } from '../lang/en-us'
import { motion } from 'motion/react'
import { SectionTitle } from '../components/Reveal'
import { inViewProps, revealItem, staggerContainer } from '../components/revealVariants'
import { FaPhone, FaEnvelope, FaLocationDot, FaGithub } from 'react-icons/fa6'

const contactItems = [
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`, Icon: FaPhone },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, Icon: FaEnvelope },
    { label: "GitHub Organization", value: contact.githubOrg.name, href: contact.githubOrg.link, Icon: FaGithub },
    { label: "Location", value: contact.location, href: undefined, Icon: FaLocationDot },
]

function Contact() {
    return (
        <section className='contact' id='contact'>
            <SectionTitle>Contact</SectionTitle>
            <motion.div
                className='contact-card'
                variants={staggerContainer}
                {...inViewProps}
            >
                {contactItems.map(({ label, value, href, Icon }) => {
                    const content = (
                        <>
                            <Icon className='contact-icon' />
                            <div className='contact-text'>
                                <span className='contact-label'>{label}</span>
                                <span className='contact-value'>{value}</span>
                            </div>
                        </>
                    )
                    return href ? (
                        <motion.a
                            key={label}
                            href={href}
                            className='contact-item'
                            variants={revealItem}
                            {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                            {content}
                        </motion.a>
                    ) : (
                        <motion.div key={label} className='contact-item' variants={revealItem}>
                            {content}
                        </motion.div>
                    )
                })}
            </motion.div>
        </section>
    )
}

export default Contact
