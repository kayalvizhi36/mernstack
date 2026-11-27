import React from 'react'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Service'
import Contact from './pages/Contacts'
import Parent from './component/Parent'
import Counter from './component/Counter'
import Login from './Auth/Login'
import Effects from './Hooks/Effect'
import FetchApi from './Hooks/FetchApi'
import Reducer from './Hooks/Reducer'
import Dashboard from './component/Dashboard'

import { Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <div>
      <Routes>
        

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="home" element={<Home name="kiki" />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="services" element={<Services />} />
          <Route path="state" element={<Counter />} />
          <Route path="effect" element={<Effects />} />
          <Route path="userdata" element={<FetchApi />} />
          <Route path="props" element={<Parent />} />
          <Route path="reducer" element={<Reducer />} />
        </Route>
         <Route path="/" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App;