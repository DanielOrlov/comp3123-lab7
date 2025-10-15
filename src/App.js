import logo from './logo.svg'
import './App.css'
import React,{Fragment} from 'react'
import College from './components/college/college.js'
import Student from './components/student/student.jsx'
import StudentObj from './components/student/studentObj.jsx'
import Employee from './components/employee/employee.jsx'

function App() {
  let name = "Daniel Orlov", studentId="101500729"
  const myStyle = {color: 'pink', fontSize:50, textAlign:'center'}
  const studObj = {
    fnm: "John",
    lnm: "Smith",
    city: "London"
  }
  return (
    <Fragment>
      <h1 style={{color: 'blue', fontSize:30}}>Hello, ReactJS</h1>
      {<img src={logo} alt='picture' style={{ width: "50%", height: "auto", margin: '0 auto', display: 'block' }} ></img>}
      <h1 style={{textAlign:"center"}}>Welcome to Fullstack Development - I</h1>
      <h2 style={{textAlign:"center"}}>React JS Programming Week07 Lab exercise</h2>
      <h2 style={myStyle}>{name}</h2>
      <h2 style={{textAlign:"center"}}>Student id: {studentId}</h2>
      <College/>
      <Employee/>
      <Student fnm="Daniel" lnm="Orlov"/>
      <StudentObj stud={{fnm: "Sokmontrey", lnm: "Sythat", city:'Toronto'}}/>
      <StudentObj stud={studObj}/>
    </Fragment>
  );
}

export default App;
