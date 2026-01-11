import React from 'react'
import MainLayout from './Templates/MainLayout'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Torus from './Pages/Torus';
import Tips from './Pages/Tips';
import Contact from './Pages/Contact';
import NotFound from './Pages/NotFound';
MainLayout;

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/torus" element={<Torus />} />
        <Route path="/tips" element={<Tips/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
  );

};

export default App