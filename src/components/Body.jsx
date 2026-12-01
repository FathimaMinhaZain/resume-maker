import './css/body.css'
import Editor from './Editor.jsx'
import { Preview } from './Preview.jsx'

export default function Body({
    contact,
    update,
    summary,

    experience,
    addExperience,
    setExperience,

    education,
    addEducation,
    setEducation,

    skill,

    project,
    setProject

}) {

    return (
        <>
            <div className="body-container">
                <Editor
                    contact={contact}
                    update={update}
                    summary={summary}

                    experience={experience}
                    addExperience={addExperience}
                    setExperience={setExperience}

                    education={education}
                    addEducation={addEducation}
                    setEducation={setEducation}

                    skill={skill}

                    project={project}
                    setProject={setProject}

                />
                <Preview
                    contact={contact}
                    summary={summary}
                    experience={experience}
                    education={education}
                    skill={skill}
                    project={project}
                />
            </div>
        </>
    )
}