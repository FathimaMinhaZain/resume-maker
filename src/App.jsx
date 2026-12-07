import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Body from './components/Body.jsx'
// import { sample } from './components/sample.js';
// import { sample } from './components/samples/mySample.js';
import { sample } from './components/samples/AiJobSample.js';


function App() {

  // show sample
  const handleShowSample = () => {
    setContact({
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      ...sample.contact
    });
    setSummary(sample.summary);
    setExperience(sample.experience);
    setEducation(sample.education);
    setSkill(sample.skill);
    setProject(sample.project);
    setCertificate(sample.certificate);

  };

  // clear btn
  const handleClear = () => {
    setContact({
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: ''
    });

    setSummary('');
    setExperience([]);
    setEducation([]);
    setSkill('');
    setProject([]);
    setCertificate([]);
  };

  // states----------------------------------------------------------------------
  // contact
  const [contact, setContact] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: ''
  });

  // summary
  const [summary, setSummary] = useState('')

  // experience
  const [experience, setExperience] = useState([])

  const addExperience = () => {
    setExperience(prev => (
      [
        ...prev,
        {
          id: Math.max(0, ...prev.map(item => item.id)) + 1,
          company: '',
          role: '',
          location: '',
          startDate: '',
          endDate: '',
          description: ''
        }
      ]
    ))
  }

  // education
  const [education, setEducation] = useState([])

  const addEducation = () => {
    setEducation(prev => (
      [
        ...prev,
        {
          id: Math.max(0, ...prev.map(item => item.id)) + 1,
          degree: '',
          school: '',
          location: '',
          startDate: '',
          endDate: '',
          description: ''
        }
      ]
    ))
  }

  // skill
  const [skill, setSkill] = useState('')

  // project
  const [project, setProject] = useState([])

  //certificate
  const [certificate, setCertificate] = useState([])

  // -------------------------------------------------------------------------------

  // update
  const update = (section, value) => {
    if (section === 'summary') {
      setSummary(value);

    } else if (section === 'contact') {
      setContact(prev => ({
        ...prev,
        ...value
      }));

    } else if (section === 'experience') {
      setExperience(prev =>
        prev.map(item =>
          item.id === value.id
            ? { ...item, ...value }
            : item
        )
      )
    } else if (section === 'education') {
      setEducation(prev =>
        prev.map(item =>
          item.id === value.id
            ? { ...item, ...value }
            : item
        )
      )
    } else if (section === 'skill') {
      setSkill(value);
    } else if (section === 'project') {
      setProject(prev =>
        prev.map(item =>
          item.id === value.id
            ? { ...item, ...value }
            : item
        )
      )
    } else if (section === 'certificate') {
      setCertificate(prev =>
        prev.map(item =>
          item.id === value.id
            ? { ...item, ...value }
            : item
        )
      )
    }
  };

  return (
    <>
      <Header onShowSample={handleShowSample} onClear={handleClear} />
      <Body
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

        certificate={certificate}
        setCertificate={setCertificate}

      />
    </>
  )
}

export default App
