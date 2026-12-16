import React from 'react';
import { credentials, certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="credentials">
      <h2>Education &amp; credentials</h2>
      <div>
        {credentials.map((cred, idx) => (
          <div key={idx} className="row">
            <div className="when">{cred.period}</div>
            <div>
              <h3>{cred.title}</h3>
              <p>{cred.detail}</p>
            </div>
          </div>
        ))}
        <div className="row">
          <div className="when" />
          <div>
            <h3>Certifications</h3>
            <p>
              {certifications.map((cert, idx) => (
                <React.Fragment key={cert.title}>
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer">
                      {cert.title}
                    </a>
                  ) : (
                    cert.title
                  )}{' '}
                  ({cert.issuer})
                  {idx < certifications.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
