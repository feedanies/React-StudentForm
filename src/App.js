import React, { useState } from 'react'
import Form from './components/Form'
import Info from './components/Info'
import './App.css'

export default function App() {

  // formdakı məlumatlar
  const [student, setStudent] = useState({
    name: "",
    surname: "",
    age: "",
    group: "",
    faculty: "Biologiya",
    about: ""
  });

  // submit olunandan sonra sağda göstərilən məlumatlar
  const [submittedStudent, setSubmittedStudent] = useState(null);

  const handleNameChange = (e) => {
    setStudent({
      ...student,
      name: e.target.value
    });
  }

  const handleSurnameChange = (e) => {
    setStudent({
      ...student,
      surname: e.target.value
    });
  }

  const handleAgeChange = (e) => {
    setStudent({
      ...student,
      age: e.target.value
    });
  }

  const handleGroupChange = (e) => {
    setStudent({
      ...student,
      group: e.target.value
    });
  }

  const handleFacultyChange = (e) => {
    setStudent({
      ...student,
      faculty: e.target.value
    });
  }

  const handleAboutChange = (e) => {
    setStudent({
      ...student,
      about: e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedStudent(student);
  }

  return (
    <div className='container'>
      <Form
        student={student}
        onNameChange={handleNameChange}
        onSurnameChange={handleSurnameChange}
        onAgeChange={handleAgeChange}
        onGroupChange={handleGroupChange}
        onFacultyChange={handleFacultyChange}
        onAboutChange={handleAboutChange}
        onSubmit={handleSubmit}
      />

      <Info student={submittedStudent} />
    </div>
  )
}
