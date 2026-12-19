import { useMemo, useRef, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import {


  projects,
  experiences,
  skillCategories,
  credentials,
  certifications,
} from '../data/portfolioData';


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

export default function Search({ query, setQuery }) {



  const docs = useMemo(() => {
    const skillText = skillCategories.map((s) => `${s.title}: ${s.items}`).join('. ');
    const certText = certifications.map((c) => `${c.title} (${c.issuer})`).join('. ');
    const raw = [
      ...projects.map((p) => ({
        id: p.id, t: 'project',
        n: p.title,
        sub: p.subtitle,
        w: p.period,
        x: p.description,
        g: p.tech,
      })),
      ...experiences.map((e) => ({
        id: e.id, t: 'internship',
        n: e.role,
        sub: e.company,
        w: e.period,
        x: e.description,
      })),
      ...credentials.map((c, i) => ({
        id: i === 2 ? 'research' : 'credentials', t: i === 2 ? 'publication' : 'education',
        n: c.title,
        sub: '',
        w: c.period,
        x: c.detail,
      })),
      { id: 'credentials', t: 'certifications', n: 'Certifications', sub: '', w: '', x: certText },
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
        return { c: d.c, s: d.c.t === 'skills' ? s * 0.35 : s };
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

  const input = useRef(null);
  useEffect(() => {
    function shortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.current.focus();
        input.current.select();
        input.current.scrollIntoView({block:'center'});
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return <section id="search" role="search">
    <label className="field">
      <FiSearch/>
      <input ref={input} type="search" aria-label="Search portfolio" placeholder="Search projects, experience and skills" value={query}
        onChange={e=>setQuery(e.target.value)} />
      <kbd>Ctrl K</kbd>
    </label>
    <div className="chips">{suggestions.map(s=><button key={s} onClick={()=>setQuery(s)}>{s}</button>)}
      {query && <button onClick={()=>setQuery('')}><FiX/> Clear</button>}
    </div>
    <div aria-live="polite">
      {query.trim() && !results.length && <p>No matches. Try a skill or company name.</p>}
      {results.map(({c})=><a className="result" key={c.n} href={'#'+(c.id || c.t)}>
        <b>{highlightText(c.n)} ↗</b> · {c.sub || c.t}
        <div>{highlightText(c.x)}</div>
      </a>)}
    </div>
  </section>
}
