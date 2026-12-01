import Textfield from '../Textfield.jsx'
import SectionCard from '../SectionCard.jsx'

export default function EducationForm({ education, addEducation, update, setEducation }) {

    //    degree  school location startdate endDate details
    const educationFields = [
        {
            key: 'degree',
            label: 'Degree',
            placeholder: 'Martial Arts, Knife Work',
            type: 'text'
        },
        {
            key: 'school',
            label: 'School',
            placeholder: 'The Dregs',
            type: 'text'
        },
        {
            key: 'location',
            label: 'Location',
            placeholder: 'Ketterdam',
            type: 'text'
        },
        {
            key: 'startDate',
            label: 'Start Date',
            placeholder: 'May 2012',
            type: 'text'
        },
        {
            key: 'endDate',
            label: 'End Date',
            placeholder: 'Jan 2013',
            type: 'text'
        },
        {
            key: 'description',
            label: 'Description',
            placeholder: 'CGPA: 10, Kill Percent: 99.99%',
            type: 'text'
        }
    ]

    const removeEducation = (id) => {
    setEducation(prev => prev.filter((item) => item.id !== id))
  }

    return (
        <>
            <div className="education-card e-card">
                <SectionCard eyebrow='04' title='Education'>
                    {education.map((item) => (
                        <div className="education-entry e-entry" key={item.id}>
                            <div className="education-header e-header">
                                <h3>Education {item.id}</h3>
                                <button className='remove-btn' onClick={() => removeEducation(item.id)}>Remove Education {item.id}</button>
                            </div>

                            <div className="field-grid">
                                {educationFields.map((field) => (

                                    <div className={field.key}  key={field.key}>
                                        <Textfield
                                            // key={field.key}
                                            label={field.label}
                                            placeholder={field.placeholder}
                                            type={field.type}
                                            value={item[field.key]}
                                            onChange={(e) =>
                                                update(
                                                    'education', {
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

                    <button className='add-education-btn add-e-btn' type="button" onClick={addEducation}>
                        + Add Education
                    </button>
                </SectionCard>
            </div>
        </>
    )
}