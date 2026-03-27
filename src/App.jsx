
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import { useState } from 'react'
import Display from './Pages/Display'
import Footer from './Components/Footer'

function App() {

  const[empDetails,setEmpDetails]=useState(
    {
      empname:"",
      empmail:"",
      empdept:"",
      position:"",
      empsalary:""
    }
  )

  return (
    <>

    <Header/>

    <Routes>
      <Route path='/' element={<Home empDetails={empDetails} setEmpDetails={setEmpDetails}/>} />
      <Route path='/details' element={<Display empDetails={empDetails} setEmpDetails={setEmpDetails}/>} />
    </Routes>
      <Footer/>
    </>
  )
}

export default App
