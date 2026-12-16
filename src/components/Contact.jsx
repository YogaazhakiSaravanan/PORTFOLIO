import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact">
        <h2>Open to Software Developer, AI Engineer and ML Engineer roles</h2>
        <a className="big" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="links">
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <FiGithub />
          </a>
          <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode">
            <SiLeetcode />
          </a>
          <a href={profile.socials.hackerrank} target="_blank" rel="noopener noreferrer" aria-label="HackerRank" title="HackerRank">
            <SiHackerrank />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
            <FiMail />
          </a>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>&copy; {profile.name}</span>
          <a href="#hero" className="back-to-top">
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </>
  );
}
