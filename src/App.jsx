import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Body from './components/Body.jsx'
import { sample } from './components/sample.js';

function App() {

  // show sample
  const handleShowSample = () => {
    setContact(sample.contact);
    setSummary(sample.summary);
    setExperience(sample.experience);
    setEducation(sample.education);
  };

  // clear btn
  const handleClear = () => {
    setContact({
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: ''
    });

    setSummary('');
    setExperience([]);
    setEducation([]);

  };

  // states----------------------------------------------------------------------
  // contact
  const [contact, setContact] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: ''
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
          ?{...item, ...value}
          : item
        )
      )
    } else if (section === 'education') {
      setEducation(prev =>
        prev.map(item => 
          item.id === value.id
          ?{...item, ...value}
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
      />
    </>
  )
}

export default App
