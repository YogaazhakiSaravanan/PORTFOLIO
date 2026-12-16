import React from 'react';
import { FiAward } from 'react-icons/fi';
import { certifications } from '../data/portfolioData';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">05 / Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card glass-card reveal">
              <div className="cert-icon">
                <FiAward size={20} />
              </div>
              <div className="cert-body">
                <span className="cert-issuer">{cert.issuer}</span>
                <h3 className="cert-title">{cert.title}</h3>
              </div>
              <span className="cert-badge">{cert.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
