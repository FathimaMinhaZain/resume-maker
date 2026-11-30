import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Body from './components/Body.jsx'
import { sample } from './components/sample.js';

function App() {

  // contact
  const [contact, setContact] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: ''
  });

  // show sample
  const handleShowSample = () => {
    setContact(sample.contact);
    setSummary(sample.summary);
    setExperience(sample.experience);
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

  };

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

  // update
  const update = (key, value) => {
    if (key === 'summary') {
      setSummary(value);
    } else {
      setContact(prev => ({
        ...prev,
        [key]: value
      }));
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
      />
    </>
  )
}

export default App
