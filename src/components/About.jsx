import React from 'react';
import { FiBookOpen, FiAward, FiMapPin } from 'react-icons/fi';
import { education, publications, profile } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">01 / Background</span>
          <h2 className="section-title">About &amp; Education</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio glass-card reveal">
            <div className="about-location">
              <FiMapPin size={15} />
              <span>{profile.location}</span>
            </div>
            <h3>Building Intelligent Systems &amp; Scalable Backends</h3>
            <p>
              I am a final-year B.E. Computer Science and Engineering (AI &amp; ML) student at KPR Institute of
              Engineering and Technology, pursuing Honors in Full Stack Development. My focus lies at the
              intersection of Generative AI, Retrieval-Augmented Generation (RAG), and production-ready FastAPI
              backends.
            </p>
            <p>
              From multi-agent CrewAI workflows and OCR medical intelligence platforms to real-time computer vision
              and Chrome extensions, I enjoy turning complex AI research into practical, user-centric software.
            </p>
          </div>

          <div className="about-education reveal">
            {education.map((edu, idx) => (
              <div key={idx} className="edu-card glass-card">
                <div className="edu-header">
                  <span className="edu-period">{edu.period}</span>
                  <span className="edu-score">{edu.score}</span>
                </div>
                <h4>{edu.institution}</h4>
                <p className="edu-degree">{edu.degree}</p>
                {edu.extra && (
                  <div className="edu-extra">
                    <FiAward size={14} />
                    <span>{edu.extra}</span>
                  </div>
                )}
              </div>
            ))}

            {publications.map((pub, idx) => (
              <div key={idx} className="pub-card glass-card">
                <div className="pub-badge">
                  <FiBookOpen size={14} />
                  <span>Publication · {pub.publisher} · {pub.date}</span>
                </div>
                <h4>{pub.title}</h4>
                <p>{pub.book}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
