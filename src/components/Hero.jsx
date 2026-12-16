import React from 'react';
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiTerminal } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { useTypewriter } from '../hooks/useTypewriter';
import { profile } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const typedRole = useTypewriter(profile.roles, 75, 40, 1600);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="pulse-dot" />
            <span>Final-Year B.E. CSE (AI &amp; ML) · Open to AI/ML &amp; SDE Roles</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="highlight">{profile.name}</span>
          </h1>

          <div className="hero-role-wrapper">
            <span className="hero-role-prefix">&gt;</span>
            <span className="hero-role-text">{typedRole}</span>
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-description">{profile.objective}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <FiArrowRight size={17} />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FiDownload size={17} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <FiGithub size={20} />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <FiLinkedin size={20} />
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode">
              <SiLeetcode size={20} />
            </a>
            <a href={profile.socials.hackerrank} target="_blank" rel="noopener noreferrer" aria-label="HackerRank" title="HackerRank">
              <SiHackerrank size={20} />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="terminal-card glass-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="terminal-title">
                <FiTerminal size={13} />
                <span>yogaazhaki.config.ts</span>
              </span>
            </div>
            <pre className="terminal-body">
              <code>
                <span className="t-kw">const</span> <span className="t-var">engineer</span> = {'{\n'}
                {'  '}name: <span className="t-str">&quot;Yogaazhaki S&quot;</span>,{'\n'}
                {'  '}degree: <span className="t-str">&quot;B.E. CSE (AI &amp; ML)&quot;</span>,{'\n'}
                {'  '}cgpa: <span className="t-num">9.13</span>,{'\n'}
                {'  '}honors: <span className="t-str">&quot;Full Stack (9.40)&quot;</span>,{'\n'}
                {'  '}focus: [<span className="t-str">&quot;LLMs&quot;</span>, <span className="t-str">&quot;RAG&quot;</span>, <span className="t-str">&quot;FastAPI&quot;</span>, <span className="t-str">&quot;React&quot;</span>],{'\n'}
                {'  '}internships: <span className="t-num">3</span>,{'\n'}
                {'  '}publication: <span className="t-str">&quot;IGI Global (2025)&quot;</span>,{'\n'}
                {'  '}available: <span className="t-bool">true</span>{'\n'}
                {'};'}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-stats glass-card">
          <div className="stat-item">
            <span className="stat-value">9.13</span>
            <span className="stat-label">B.E. CGPA (AI &amp; ML)</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">9.40</span>
            <span className="stat-label">Full-Stack Honors</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">3</span>
            <span className="stat-label">Industry Internships</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">1</span>
            <span className="stat-label">IGI Global Publication</span>
          </div>
        </div>
      </div>
    </section>
  );
}
