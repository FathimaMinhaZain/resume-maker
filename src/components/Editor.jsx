import './css/editor.css'
import ContactForm from './forms/ContactForm.jsx'
import SummaryForm from './forms/SummaryForm.jsx'
import ExperienceForm from './forms/ExperienceForm.jsx'

export default function Editor({contact, update, summary, experience, addExperience}) {
    return (
        <div className="editor-container">
            <div className="personal-info">
                <ContactForm contact={contact} update={update} />
                <SummaryForm summary={summary} update={update} />
                <ExperienceForm experience={experience} addExperience={addExperience} />
            </div>

        </div>
    )
}