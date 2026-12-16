import React, { useState } from 'react';
import { FiGithub } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import './Projects.css';

const categoryMap = {
  'VideoCtrl-F': 'GenAI & LLM',
  CodeMate: 'GenAI & LLM',
  'HealthLens AI': 'GenAI & LLM',
  JobShield: 'ML & vision',
  'Smart Hostel Anomaly Detection': 'ML & vision',
  'Job Seeker Web App': 'Full-stack',
};

const filterOptions = ['All', 'GenAI & LLM', 'ML & vision', 'Full-stack'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visibleProjects = projects.filter(
    (p) => filter === 'All' || categoryMap[p.title] === filter
  );

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="filters">
        {filterOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            aria-pressed={filter === opt}
            onClick={() => setFilter(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <div>
        {visibleProjects.map((p, i) => (
          <details key={p.id} open={i === 0}>
            <summary>
              <strong>{p.title}</strong>
              <span>{p.period}</span>
              <em>{p.subtitle}</em>
            </summary>
            <div className="body">
              <p>{p.description}</p>
              {p.title === 'VideoCtrl-F' && (
                <div className="diagram">
                  <svg
                    viewBox="0 0 640 150"
                    role="img"
                    aria-label="VideoCtrl-F pipeline: video frames are sampled, embedded with SigLIP-2, stored in a PostgreSQL HNSW index, and a text query is embedded into the same space to return ranked moments"
                  >
                    <defs>
                      <marker
                        id="ar"
                        viewBox="0 0 8 8"
                        refX="7"
                        refY="4"
                        markerWidth="7"
                        markerHeight="7"
                        orient="auto"
                      >
                        <path d="M0 0L8 4L0 8z" fill="var(--acc)" />
                      </marker>
                    </defs>
                    <g
                      fontFamily="IBM Plex Sans,sans-serif"
                      fontSize="13"
                      fill="var(--fg)"
                      textAnchor="middle"
                    >
                      <g stroke="var(--line)" fill="var(--card)">
                        <rect x="2" y="14" width="136" height="46" rx="8" />
                        <rect x="170" y="14" width="136" height="46" rx="8" />
                        <rect x="338" y="14" width="136" height="46" rx="8" />
                        <rect x="502" y="14" width="136" height="46" rx="8" />
                      </g>
                      <g stroke="var(--acc)" strokeWidth="1.6" markerEnd="url(#ar)">
                        <path d="M138 37H168" />
                        <path d="M306 37H336" />
                        <path d="M474 37H500" />
                        <path d="M238 100V62" fill="none" />
                        <path d="M300 116H406V62" fill="none" />
                      </g>
                      <text x="70" y="42" stroke="none">Adaptive sampling</text>
                      <text x="238" y="42">SigLIP-2 embeddings</text>
                      <text x="406" y="42">Postgres + HNSW</text>
                      <text x="570" y="42">Ranked moments</text>
                      <rect x="150" y="100" width="150" height="32" rx="16" fill="var(--hi)" />
                      <text x="225" y="121">“red door opening”</text>
                      <text x="320" y="146" fill="var(--mut)" fontSize="12">
                        Frames and queries share one embedding space
                      </text>
                    </g>
                  </svg>
                </div>
              )}
              <div className="tags">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {p.github && (
                <a
                  className="gh"
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} on GitHub`}
                  title="View on GitHub"
                >
                  <FiGithub />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
