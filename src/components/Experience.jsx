import React from 'react';
import { FiBriefcase } from 'react-icons/fi';
import { experiences } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">04 / Industry</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item reveal">
              <div className="timeline-marker">
                <FiBriefcase size={16} />
              </div>
              <div className="timeline-content glass-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <span className="exp-period">{exp.period}</span>
                </div>
                <ul className="exp-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
