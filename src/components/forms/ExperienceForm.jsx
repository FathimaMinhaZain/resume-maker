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
      // id
      key: 'company',
      label: 'company',
      placeholder: 'The Dregs',
      type: 'text',
      // startDate:'',
      // endDate:'',
      // description:''
    },
    {
      key: 'role',
      label: 'role',
      placeholder: 'Spy',
      type: 'text',
    },
    {
      key: 'location',
      label: 'Location',
      placeholder: 'Ketterdam, Fjerda',
      type: 'text',
    }
  ]

  return (
    <>
      <div className="experience-card">
        <SectionCard
          eyebrow='03'
          title='Experience'
        >

          <div className="field-grid">
            {experienceFields.map((field) =>( 
              <Textfield
                value={field.key}
                label={field.label}
                placeholder={field.placeholder}
                type={field.type}
              />
            ))}
          </div>

        </SectionCard>
      </div>
    </>
  )
}
