import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Accessories from './pages/Accessories'
import Community from './pages/Community'
import Videos from './pages/Videos'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    // <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/accessories' element={<Accessories />} />
        <Route path='/videos' element={<Videos />} />
        <Route path='/community' element={<Community />} />
        <Route path='/login' element={<Login />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App