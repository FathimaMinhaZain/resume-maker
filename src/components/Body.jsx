import './css/body.css'
import Editor from './Editor.jsx'
import { Preview } from './Preview.jsx'

export default function Body({
    contact,
    update,
    summary,
    experience,
    addExperience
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
                />
                <Preview
                    contact={contact}
                    summary={summary}
                    experience={experience}
                    addExperience={addExperience}
                />
            </div>
        </>
    )
}