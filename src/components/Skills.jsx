import React from 'react';
import { skillCategories } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">02 / Technical Stack</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-card glass-card reveal">
              <h3 className="skill-card-title">{category.title}</h3>
              <div className="skill-pills">
                {category.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
