import React from 'react';
import { profile } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ toggleTheme }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <b className="brand-name">{profile.name}</b>
        <a className="h" href="#work">Work</a>
        <a className="h" href="#projects">Projects</a>
        <a className="h" href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
        <button id="theme" onClick={toggleTheme} aria-label="Switch colour theme">
          Theme
        </button>
      </div>
    </header>
  );
}
