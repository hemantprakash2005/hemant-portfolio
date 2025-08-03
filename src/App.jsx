// for routing between the pages

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Education from './pages/Education';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Languages from './pages/Languages';
import LisCert from './pages/Liscene-Certification'

function App() {
  // Force full page reload on module updates in development
  if (module.hot) {
    module.hot.accept(() => {
      window.location.reload();
    });
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/lis-cert" element={<LisCert />} />
      </Routes>
    </Router>
  );
}

export default App;
