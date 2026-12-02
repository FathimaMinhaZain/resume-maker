import './css/preview.css'
import PreviewSection from './PreviewSection.jsx'
import { useEffect, useRef, useState } from 'react'

const A4_WIDTH_PX = (210 / 25.4) * 96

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

    return (
        <>
            <div className="preview-container" ref={previewRef}>
                <div className="preview-card" style={{ zoom: pageScale }}>

                    <h1 className="preview-name">{contact.name}</h1>

                    {contact.title && (
                        <h2 className="preview-title">{contact.title}</h2>
                    )}

                    <div className="preview-contact">
                        {contact.phone && <span>{contact.phone}</span>}
                        {contact.email && <span>{contact.email}</span>}
                        {contact.location && <span>{contact.location}</span>}
                        {contact.linkedin && <p className="preview-link">{contact.linkedin}</p>}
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
                                        {item.role && <h3>{item.role}</h3>}

                                        {(item.startDate || item.endDate) && (
                                            <p>
                                                {item.startDate}
                                                {item.startDate && item.endDate && ' - '}
                                                {item.endDate}
                                            </p>
                                        )}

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

                    <div className="preview-education">
                        {education.length > 0 && (
                            <PreviewSection title="Education">

                                {education.map((item) => (
                                    <div key={item.id}>
                                        {item.degree && <h3>{item.degree}</h3>}

                                        {(item.startDate || item.endDate) && (
                                            <p>
                                                {item.startDate}
                                                {item.startDate && item.endDate && ' - '}
                                                {item.endDate}
                                            </p>
                                        )}

                                        {(item.school || item.location) && (
                                            <h6>
                                                {item.school}
                                                {item.school && item.location && ' | '}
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
                            <PreviewSection title='Skill'>
                                {skill}
                            </PreviewSection>
                        )}
                    </div>

                    <div className="preview-project">
                        {project.length > 0 && (
                            <PreviewSection title="project">

                                {project.map((item) => (
                                    <div key={item.id}>
                                        {item.name && <h3>{item.name}</h3>}

                                        {item.link && <h5>{item.link}</h5>}
                                        {item.description && <p>{item.description}</p>}
                                    </div>
                                ))}

                            </PreviewSection>
                        )}
                    </div>

                    <div className="preview-certificate">
                        {certificate.length > 0 && (
                            <PreviewSection title="certificate">

                                {certificate.map((item) => (
                                    <div key={item.id}>
                                        {item.certification && <h3>{item.certification}</h3>}

                                        {(item.academy || item.date) && (
                                            <h6>
                                                {item.academy}
                                                {item.academy && item.date && ' | '}
                                                {item.date}
                                            </h6>
                                        )}
                                        {item.description && <p>{item.description}</p>}
                                    </div>
                                ))}

                            </PreviewSection>
                        )}
                    </div>

                </div>

            </div>


        </>
    )
}