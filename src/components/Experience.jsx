import React from 'react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="work">
      <small>Industry internships</small><h2>Experience</h2>
      <div>
        {experiences.map((exp) => (
          <div id={exp.id} key={exp.id} className="row">
            <div className="when">{exp.period}</div>
            <div>
              <h3>{exp.role}</h3>
              <div style={{ color: 'var(--mut)' }}>{exp.company}</div>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
