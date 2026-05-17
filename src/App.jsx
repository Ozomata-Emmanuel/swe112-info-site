import React from 'react'
import Assignments from './pages/Assignments';
import Lecturer from './pages/Lecturer';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from './pages/Home';
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/lecturer" element={<Lecturer />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  )
}

export default App