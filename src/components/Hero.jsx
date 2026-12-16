import React, { useState, useMemo } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import {
  profile,
  stats,
  projects,
  experiences,
  skillCategories,
  credentials,
  certifications,
} from '../data/portfolioData';
import './Hero.css';

const STOP = new Set(
  'what have you built with the a an and of in is are did do i me my your how about tell on for to can has was were it this that which who'.split(' ')
);

const SYN = {
  rag: ['retrieval', 'vector', 'embeddings', 'chromadb'],
  genai: ['generative', 'llms'],
  ml: ['machine', 'learning'],
  cv: ['computer', 'vision', 'opencv'],
  backend: ['fastapi', 'api', 'apis'],
  frontend: ['react', 'typescript'],
  job: ['intern'],
  work: ['intern'],
  experience: ['intern'],
  paper: ['publication', 'book'],
  research: ['publication'],
  cgpa: ['education'],
  college: ['education'],
  degree: ['education'],
  hire: ['roles'],
  ai: ['llms', 'generative'],
};

const stem = (w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const tok = (s) => (s.toLowerCase().match(/[a-z0-9+#.]+/g) || []).map(stem);
const isHit = (q, d) => d.startsWith(q) || (d.length > 3 && q.startsWith(d));

const suggestions = ['RAG', 'FastAPI', 'internship', 'computer vision', 'publication', 'CGPA'];

export default function Hero() {
  const [inputVal, setInputVal] = useState('RAG');
  const [query, setQuery] = useState('RAG');

  const docs = useMemo(() => {
    const skillText = skillCategories.map((s) => `${s.title}: ${s.items}`).join('. ');
    const certText = certifications.map((c) => `${c.title} (${c.issuer})`).join('. ');
    const raw = [
      ...projects.map((p) => ({
        t: 'project',
        n: p.title,
        sub: p.subtitle,
        w: p.period,
        x: p.description,
        g: p.tech,
      })),
      ...experiences.map((e) => ({
        t: 'internship',
        n: e.role,
        sub: e.company,
        w: e.period,
        x: e.description,
      })),
      ...credentials.map((c, i) => ({
        t: i === 2 ? 'publication' : 'education',
        n: c.title,
        sub: '',
        w: c.period,
        x: c.detail,
      })),
      { t: 'certifications', n: 'Certifications', sub: '', w: '', x: certText },
      { t: 'skills', n: 'Skills', sub: '', w: '', x: skillText },
    ];

    return raw.map((c) => ({
      c,
      tk: tok(`${c.n} ${c.n} ${c.n} ${c.sub} ${c.t} ${c.x} ${(c.g || []).join(' ')}`),
    }));
  }, []);

  const { results, termsMap } = useMemo(() => {
    const m = new Map();
    tok(query)
      .filter((w) => !STOP.has(w))
      .forEach((w) => {
        m.set(w, 1);
        (SYN[w] || []).forEach((s) => {
          if (!m.has(s)) m.set(s, 0.55);
        });
      });

    if (!m.size) return { results: [], termsMap: m };

    const N = docs.length;
    const idf = {};
    m.forEach((_, t) => {
      const df = docs.filter((d) => d.tk.some((w) => isHit(t, w))).length;
      idf[t] = Math.log(1 + N / (1 + df));
    });

    const r = docs
      .map((d) => {
        let s = 0;
        m.forEach((wt, t) => {
          const tf = d.tk.filter((w) => isHit(t, w)).length;
          if (tf) s += wt * idf[t] * (1 + Math.log(tf));
        });
        return { c: d.c, s };
      })
      .filter((o) => o.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 4);

    return { results: r, termsMap: m };
  }, [query, docs]);

  const highlightText = (text) => {
    if (!termsMap.size) return text;
    const parts = text.split(/([A-Za-z0-9+#.]+)/g);
    return parts.map((part, idx) => {
      if (/^[A-Za-z0-9+#.]+$/.test(part)) {
        const k = stem(part.toLowerCase());
        for (const t of termsMap.keys()) {
          if (isHit(t, k)) return <mark key={idx}>{part}</mark>;
        }
      }
      return part;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(inputVal);
  };

  const topScore = results.length ? results[0].s : 1;

  return (
    <section id="hero" style={{ paddingTop: 0 }}>
      <h1>{profile.name}</h1>
      <p className="hero-loc">Madurai, Tamil Nadu</p>
      <p className="lede">{profile.headline}</p>

      <div className="roles">
        <span>AI Engineer</span>
        <span>ML Engineer</span>
        <span>Software Developer</span>
      </div>

      <p className="soc">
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
      </p>

      <form className="q" onSubmit={handleSubmit} role="search">
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          aria-label="Search projects, experience and skills"
          autoComplete="off"
        />
        <button type="submit">Search</button>
      </form>

      <div className="sug">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setInputVal(s);
              setQuery(s);
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {query.trim() && (
        <p className="note">
          {results.length
            ? `${results.length} best matches, ranked by keyword relevance in your browser.`
            : `No match for “${query}”.`}
        </p>
      )}

      <div aria-live="polite">
        {results.map((o, idx) => (
          <article key={idx} className="hit">
            <h3>
              {highlightText(o.c.n)}
              <small>
                {o.c.t}
                {o.c.w ? ` · ${o.c.w}` : ''}
                {o.c.sub ? ` · ${o.c.sub}` : ''}
              </small>
            </h3>
            <p>{highlightText(o.c.x)}</p>
            <div className="bar" title="Relative relevance">
              <i style={{ width: `${Math.max(8, Math.round((o.s / topScore) * 100))}%` }} />
            </div>
          </article>
        ))}
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
