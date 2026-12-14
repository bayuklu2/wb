import { useState } from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import './App.css'
import { Dashboard } from './pages/Dashboard'
import { Navbar } from './components/Navbar'
import { Customer } from './pages/Customer'
import { MainLayout } from './layouts/MainLayout'
import { Login } from './pages/Login'
import { Book } from './pages/Book'
import { Treatment } from './pages/Treatment'
import { Therapist } from './pages/Therapist'
import { Driver } from './pages/Driver'
import { Group } from './pages/Group'

function App() {
  return(
    <>
      <Router>
        <Routes>
          {/* Halalman tanpa navbar */}
          <Route path='/login' element={<Login/>}/>
          
          {/* Halaman dengan navbar */}
          <Route element={<MainLayout/>}>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/customer' element={<Customer/>}/>
            <Route path='/book' element={<Book/>}/>
            <Route path='/treatment' element={<Treatment/>}/>
            <Route path='/therapist' element={<Therapist/>}/>
            <Route path='/driver' element={<Driver/>}/>
            <Route path='/group' element={<Group/>}/>
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
