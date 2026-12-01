import Textfield from '../Textfield.jsx'
import SectionCard from '../SectionCard.jsx'

export default function CertificateForm({ certificate, update, setCertificate }) {

    //    certification  academy location Date desc
    const CertificateFields = [
        {
            key: 'certification',
            label: 'Certification',
            placeholder: 'Martial Arts, Knife Work',
            type: 'text'
        },
        {
            key: 'academy',
            label: 'academy',
            placeholder: 'The Dregs',
            type: 'text'
        },
        {
            key: 'date',
            label: 'Date',
            placeholder: 'Jan 2013',
            type: 'text'
        },
        {
            key: 'description',
            label: 'Description',
            placeholder: 'Sword, dagger fighting',
            type: 'text'
        }
    ]

    const addCertificate = () => {
        setCertificate(prev => (
            [
                ...prev,
                {
                    id: Math.max(0, ...prev.map(item => item.id)) + 1,
                    certification: '',
                    academy: '',
                    date: '',
                    description: ''
                }
            ]
        ))
    }

    const removeCertificate = (id) => {
        setCertificate(prev => prev.filter((item) => item.id !== id))
    }

    return (
        <>
            <div className="Certificate-card e-card">
                <SectionCard eyebrow='07' title='Certificate'>
                    {certificate.map((item) => (
                        <div className="Certificate-entry e-entry" key={item.id}>
                            <div className="Certificate-header e-header">
                                <h3>Certificate {item.id}</h3>
                                <button className='remove-btn' onClick={() => removeCertificate(item.id)}>Remove Certificate {item.id}</button>
                            </div>

                            <div className="field-grid">
                                {CertificateFields.map((field) => (

                                    <div className={field.key} key={field.key}>
                                        <Textfield
                                            // key={field.key}
                                            label={field.label}
                                            placeholder={field.placeholder}
                                            type={field.type}
                                            value={item[field.key]}
                                            onChange={(e) =>
                                                update(
                                                    'certificate', {
                                                    id: item.id,
                                                    [field.key]: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                ))}
                            </div>

                            <hr />
                        </div>
                    ))}

                    <button className='add-Certificate-btn add-e-btn' type="button" onClick={addCertificate}>
                        + Add Certificate
                    </button>
                </SectionCard>
            </div>
        </>
    )
}