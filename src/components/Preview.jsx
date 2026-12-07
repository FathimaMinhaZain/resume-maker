import './css/preview.css'
import PreviewSection from './PreviewSection.jsx'
import { useEffect, useRef, useState } from 'react'

const A4_WIDTH_PX = (210 / 25.4) * 96

function getExternalHref(value) {
    try {
        const href = /^https?:\/\//i.test(value) ? value : `https://${value}`
        const url = new URL(href)
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null
    } catch {
        return null
    }
}

function ExternalLink({ value, className, children }) {
    const href = getExternalHref(value)
    const Component = href ? 'a' : 'span'

    return (
        <Component
            className={className}
            href={href ?? undefined}
            target={href ? '_blank' : undefined}
            rel={href ? 'noreferrer' : undefined}
        >
            {children}
        </Component>
    )
}

function ProjectDescription({ description }) {
    const lines = description.split(/\r?\n/)
    const technologyMatch = lines[0]?.match(/^Technologies:\s*(.*)$/i)
    const descriptionLines = (technologyMatch ? lines.slice(1) : lines)
        .map(line => line.trim())
        .filter(Boolean)
    const hasBullets = descriptionLines.some(line => /^[•*-]\s*/.test(line))

    return (
        <>
            {technologyMatch && (
                <p className="preview-project-technologies">
                    <strong>Technologies:</strong> {technologyMatch[1]}
                </p>
            )}
            {descriptionLines.length > 0 && (
                hasBullets ? (
                    <ul className="preview-project-bullets">
                        {descriptionLines.map((line, index) => (
                            <li key={index}>{line.replace(/^[•*-]\s*/, '')}</li>
                        ))}
                    </ul>
                ) : (
                    <p className="preview-project-description">{descriptionLines.join('\n')}</p>
                )
            )}
        </>
    )
}

export function Preview({
    contact,
    summary,
    experience,
    education,
    skill,
    project,
    certificate
}) {

    const previewRef = useRef(null)
    const [pageScale, setPageScale] = useState(1)

    useEffect(() => {
        const preview = previewRef.current
        if (!preview) return

        const observer = new ResizeObserver(([entry]) => {
            setPageScale(Math.min(1, entry.contentRect.width / A4_WIDTH_PX))
        })

        observer.observe(preview)
        return () => observer.disconnect()
    }, [])

    const skillLines = skill.split(/\r?\n/).filter(line => line.trim())
    const contactDetails = [
        contact.location,
        contact.phone,
        contact.email
    ].filter(Boolean)
    const profileLinks = [
        { label: 'LinkedIn', value: contact.linkedin },
        { label: 'GitHub', value: contact.github }
    ].filter(link => link.value)

    return (
        <>
            <div className="preview-container" ref={previewRef}>
                <div className="preview-card" style={{ zoom: pageScale }}>

                    <h1 className="preview-name">{contact.name}</h1>

                    {contact.title && (
                        <h2 className="preview-title">{contact.title}</h2>
                    )}

                    <div className="preview-contact">
                        {contactDetails.length > 0 && (
                            <div className="preview-contact-details">
                                {contactDetails.map((detail, index) => (
                                    <span key={`${detail}-${index}`}>
                                        {index > 0 && <span className="preview-contact-separator"> · </span>}
                                        {detail}
                                    </span>
                                ))}
                            </div>
                        )}
                        {profileLinks.length > 0 && (
                            <div className="preview-profile-links">
                                {profileLinks.map(({ label, value }, index) => {
                                    const href = getExternalHref(value)
                                    return (
                                        <span key={label}>
                                            {index > 0 && <span className="preview-contact-separator"> · </span>}
                                            {href ? (
                                                <a href={href} target="_blank" rel="noreferrer">{label}</a>
                                            ) : label}
                                        </span>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    <div className="preview-summary">
                        {summary.trim() && (
                            <PreviewSection title='Summary'>
                                {summary}
                            </PreviewSection>
                        )}
                    </div>

                    <div className="preview-experience">
                        {experience.length > 0 && (
                            <PreviewSection title="Experience">

                                {experience.map((item) => (
                                    <div key={item.id}>
                                        <div className="entry-date-combo">
                                            {item.role && <h3>{item.role}</h3>}

                                            {(item.startDate || item.endDate) && (
                                                <p>
                                                    {item.startDate}
                                                    {item.startDate && item.endDate && ' - '}
                                                    {item.endDate}
                                                </p>
                                            )}
                                        </div>

                                        {(item.company || item.location) && (
                                            <h6>
                                                {item.company}
                                                {item.company && item.location && ' | '}
                                                {item.location}
                                            </h6>
                                        )}

                                        {item.description && <p>{item.description}</p>}
                                    </div>
                                ))}

                            </PreviewSection>
                        )}
                    </div>

                    <div className="preview-skill">
                        {skill.trim() && (
                            <PreviewSection title='Skills'>
                                <div className="preview-skill-content">
                                    {skillLines.map(line => {
                                        const labelEnd = line.indexOf(':')

                                        return (
                                            <div className="preview-skill-category" key={line}>
                                                {labelEnd === -1 ? line : (
                                                    <>
                                                        <strong>{line.slice(0, labelEnd + 1)}</strong>
                                                        {line.slice(labelEnd + 1)}
                                                    </>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </PreviewSection>
                        )}
                    </div>

                    <div className="preview-education">
                        {education.length > 0 && (
                            <PreviewSection title="Education">
                                {education.map((item) => (
                                    <article className="preview-education-entry" key={item.id}>
                                        <div className="entry-date-combo education-date-combo">
                                            {item.degree && <h3>{item.degree}</h3>}
                                            {(item.startDate || item.endDate) && (
                                                <p>
                                                    {item.startDate}
                                                    {item.startDate && item.endDate && ' - '}
                                                    {item.endDate}
                                                </p>
                                            )}
                                        </div>
                                        {(item.school || item.location) && (
                                            <h6>
                                                {item.school}
                                                {item.school && item.location && ' | '}
                                                {item.location}
                                            </h6>
                                        )}
                                        {item.description && <p>{item.description}</p>}
                                    </article>
                                ))}
                            </PreviewSection>
                        )}
                    </div>

                    {project.length > 0 && (
                        <div className="preview-project">
                            <PreviewSection title="Projects">
                                {project.map((item) => (
                                    <article className="preview-project-entry" key={item.id}>
                                        {item.name && <h3>{item.name}</h3>}
                                        {item.description && <ProjectDescription description={item.description} />}
                                        {item.link && (
                                            <p className="preview-project-link">
                                                <ExternalLink value={item.link}>Project link</ExternalLink>
                                            </p>
                                        )}
                                    </article>
                                ))}
                            </PreviewSection>
                        </div>
                    )}

                    {certificate.length > 0 && (
                        <div className="preview-certificate">
                            <PreviewSection title="Certifications">
                                {certificate.map((item) => (
                                    <article className="preview-certification-entry" key={item.id}>
                                        {item.certification && <h3>{item.certification}</h3>}
                                        {(item.academy || item.date) && (
                                            <div className="preview-certification-meta">
                                                <h6>{item.academy}</h6>
                                                <p>{item.date}</p>
                                            </div>
                                        )}
                                        {item.description && <p>{item.description}</p>}
                                    </article>
                                ))}
                            </PreviewSection>
                        </div>
                    )}

                </div>

            </div>


        </>
    )
}