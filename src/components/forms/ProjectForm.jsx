import Textfield from '../Textfield.jsx'
import Textarea from '../Textarea.jsx'
import SectionCard from '../SectionCard.jsx'

export default function ProjectForm({ project, update, setProject }) {

  const ProjectFields = [
    {
      key: 'name',
      label: 'Project Name',
      placeholder: 'The Heist',
      type: 'text'
    },
    {
      key: 'link',
      label: 'Project Link',
      placeholder: 'six of crows',
      type: 'url'
    },
    {
      key: 'description',
      label: 'Description',
      placeholder: 'Technologies: React, JavaScript\n• Built a responsive app\n• Added user authentication',
      type: 'textarea'
    }
  ]

  // title, link, descp

  const addProject = () => {
    setProject(prev => (
      [
        ...prev,
        {
          id: Math.max(0, ...prev.map(item => item.id)) + 1,
          name: '',
          link: '',
          description: ''
        }
      ]
    ))
  }

  const removeProject = (id) => {
    setProject(prev => prev.filter((item) => item.id !== id))
  }

  return (
    <>
      <div className="Project-card e-card">
        <SectionCard
          eyebrow='06'
          title='Project'
        >

          {project.map((item) => (
            <div className='project-entry e-entry' key={item.id}>
              <div className="project-header e-header">
                <h3>Project {item.id}</h3>
                <button className='remove-btn' onClick={() => removeProject(item.id)}>Remove Project {item.id}</button>
              </div>

              <div className="field-grid">
                {ProjectFields.map((field) => (

                  <div className={field.key}  key={field.key}>
                    {field.type === 'textarea' ? (
                      <Textarea
                        label={field.label}
                        placeholder={field.placeholder}
                        value={item[field.key]}
                        onChange={(e) =>
                          update('project', {
                            id: item.id,
                            [field.key]: e.target.value
                          })
                        }
                      />
                    ) : (
                      <Textfield
                        label={field.label}
                        placeholder={field.placeholder}
                        type={field.type}
                        value={item[field.key]}
                        onChange={(e) =>
                          update('project', {
                            id: item.id,
                            [field.key]: e.target.value
                          })
                        }
                      />
                    )}
                  </div>

                ))}
              </div>

              <hr />

            </div>
          ))}

          <button className='add-Project-btn add-e-btn' type="button" onClick={addProject}>
            + Add Project
          </button>

        </SectionCard>
      </div>
    </>
  )
}
