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
    setEducation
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

                />
                <Preview
                    contact={contact}
                    summary={summary}
                    experience={experience}
                    // addExperience={addExperience}
                    education={education}
                // addEducation={addEducation}
                />
            </div>
        </>
    )
}