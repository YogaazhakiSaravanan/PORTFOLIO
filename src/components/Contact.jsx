import React, { useState } from 'react';
import { FiMail, FiPhone, FiCopy, FiCheck, FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-card glass-card reveal">
          <span className="section-eyebrow">06 / Get In Touch</span>
          <h2 className="section-title">Let&apos;s Build Something Intelligent</h2>
          <p className="contact-subtitle">
            I&apos;m actively looking for AI/ML Engineer, GenAI Developer, and Full-Stack Software Development
            opportunities. Feel free to reach out!
          </p>

          <div className="contact-methods">
            <div className="contact-item">
              <div className="contact-item-info">
                <FiMail className="contact-icon" size={18} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <button
                className="copy-btn"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-info">
                <FiPhone className="contact-icon" size={18} />
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              </div>
              <button
                className="copy-btn"
                onClick={() => handleCopy(profile.phone, 'phone')}
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="contact-footer-links">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill">
              <FiLinkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="social-pill">
              <FiGithub size={16} />
              <span>GitHub</span>
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" className="social-pill">
              <SiLeetcode size={16} />
              <span>LeetCode</span>
            </a>
            <a href={profile.socials.hackerrank} target="_blank" rel="noopener noreferrer" className="social-pill">
              <SiHackerrank size={16} />
              <span>HackerRank</span>
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="social-pill social-pill--accent">
              <FiDownload size={16} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <footer className="site-footer">
          <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</p>
        </footer>
      </div>
    </section>
  );
}
