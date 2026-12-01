import './css/editor.css'
import ContactForm from './forms/ContactForm.jsx'
import SummaryForm from './forms/SummaryForm.jsx'
import ExperienceForm from './forms/ExperienceForm.jsx'
import EducationForm from './forms/EducationForm.jsx'
import SkillForm from './forms/SkillForm.jsx'
import ProjectForm from './forms/ProjectForm.jsx'
import CertificateForm from './forms/CertificationForm.jsx'

export default function Editor({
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
    setProject,

    certificate,
    setCertificate
}) {
    return (
        <div className="editor-container">
            <div className="personal-info">
                <ContactForm contact={contact} update={update} />
                <SummaryForm summary={summary} update={update} />
                <ExperienceForm experience={experience} addExperience={addExperience} update={update} setExperience={setExperience} />
                <EducationForm education={education} addEducation={addEducation} update={update} setEducation={setEducation} />
                <SkillForm skill={skill} update={update} />
                <ProjectForm project={project} update={update} setProject={setProject} />
                <CertificateForm certificate={certificate} update={update} setCertificate={setCertificate} />
            </div>

        </div>
    )
}