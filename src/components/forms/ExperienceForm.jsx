import Textfield from '../Textfield.jsx'
import SectionCard from '../SectionCard.jsx'

export default function ExperienceForm({ experience, addExperience, update, setExperience }) {

  const experienceFields = [

    {
      key: 'role',
      label: 'Role',
      placeholder: 'The Wraith',
      type: 'text'
    },
    {
      key: 'company',
      label: 'Company',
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
      placeholder: 'Spider',
      type: 'text'
    }
  ]

  const removeExperience = (id) => {
    setExperience(prev => prev.filter((item) => item.id !== id))
  }

  return (
    <>
      <div className="experience-card e-card">
        <SectionCard
          eyebrow='03'
          title='Experience'
        >

          {experience.map((item) => (
            <div className='experience-entry e-entry' key={item.id}>
              <div className="experience-header e-header">
                <h3>Role {item.id}</h3>
                <button className='remove-btn' onClick={() => removeExperience(item.id)}>Remove Role {item.id}</button>
              </div>

              <div className="field-grid">
                {experienceFields.map((field) => (

                  <div className={field.key}  key={field.key}>
                    <Textfield
                      // key={field.key}
                      label={field.label}
                      placeholder={field.placeholder}
                      type={field.type}
                      value={item[field.key]}
                      onChange={(e) =>
                        update(
                          'experience', {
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

          <button className='add-experience-btn add-e-btn' type="button" onClick={addExperience}>
            + Add Experience
          </button>

        </SectionCard>
      </div>
    </>
  )
}
