import Textfield from '../Textfield.jsx'
import SectionCard from '../SectionCard.jsx'

//     {
//   id:'',
// company:'',
// role:'',
// location:'',
// startDate:'',
// endDate:'',
// description:''
// }

export default function ExperienceForm({ experience, addExperience }) {

  const experienceFields = [

    {
      key: 'role',
      label: 'Role',
      placeholder: 'The Wraith',
      type: 'text'
    },
    {
      // id
      key: 'company',
      label: 'Company',
      placeholder: 'The Dregs',
      type: 'text'
    },
    {
      key: 'location',
      label: 'Location',
      placeholder: 'Ketterdam, Fjerda',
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

  return (
    <>
      <div className="experience-card">
        <SectionCard
          eyebrow='03'
          title='Experience'
        >

          {experience.map((item) => (
            <div className='experience-entry' key={item.id}>

              <h3>Role {item.id}</h3>

              <div className="field-grid">
                {experienceFields.map((field) => (

                  <div className={field.key}>
                    <Textfield
                      key={field.key}
                      label={field.label}
                      placeholder={field.placeholder}
                      type={field.type}
                    />
                  </div>

                ))}
              </div>

              <hr />

            </div>
          ))}

          <button className='add-experience-btn' type="button" onClick={addExperience}>
            + Add Experience
          </button>

        </SectionCard>
      </div>
    </>
  )
}
