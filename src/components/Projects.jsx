import React, { useState } from 'react';
import { FiGithub, FiFolder } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import './Projects.css';

const categories = ['All', 'AI & GenAI', 'Full-Stack', 'Computer Vision'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-header-row reveal">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">03 / Featured Work</span>
            <h2 className="section-title">Projects</h2>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`project-card glass-card ${index === 0 && activeCategory === 'All' ? 'project-card--featured' : ''}`}
            >
              <div className="project-card-top">
                <div className="project-top-left">
                  <div className="project-icon">
                    <FiFolder size={20} />
                  </div>
                  <span className="project-index">0{index + 1}</span>
                  {index === 0 && activeCategory === 'All' && (
                    <span className="featured-pill">Featured</span>
                  )}
                </div>
                <div className="project-meta">
                  <span className="project-period">{project.period}</span>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${project.title} GitHub`}
                      title="View on GitHub"
                    >
                      <FiGithub size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
