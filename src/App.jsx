import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Search from './components/Search';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [query, setQuery] = useState("")
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="wrap">
        <Hero />
        <Search query={query} setQuery={setQuery}/>
        <Projects />
        <Experience />
        <Projects more />
        <Skills onSearch={item=>{
          setQuery(item)
          document.querySelector('#search input').focus({preventScroll:true})
          document.getElementById('search').scrollIntoView()
        }}/>
        <Certifications />
        <Contact />
      </main>
    </>
  );
}

export default App;