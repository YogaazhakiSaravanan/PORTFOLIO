import React from 'react';
import { skillCategories } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <dl className="skills">
        {skillCategories.map((cat) => (
          <React.Fragment key={cat.title}>
            <dt>{cat.title}</dt>
            <dd>{cat.items}</dd>
          </React.Fragment>
        ))}
      </dl>
    </section>
  );
}
