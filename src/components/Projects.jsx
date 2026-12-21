import {useState} from 'react'
import {FiGithub,FiSearch} from 'react-icons/fi'
import {projects} from '../data/portfolioData'
import './Projects.css'

const frames=['Red door','Blue window','Green tree']
function Film(){
  const [frame,select]=useState(0)
  return <div className="preview film">
    <small>Sample video search</small>
    <div className="frames">{frames.map((name,i)=>
      <svg viewBox="0 0 90 80" key={name} className={frame===i?'selected':''} aria-hidden="true">
        <rect width="90" height="80" fill="#c7e1ff"/>
        <path d="M0 54L68 39L90 45V80H0Z" fill="#8bab96"/>
        {i===2?<><path stroke="#815036" strokeWidth="6" d="M45 32v35"/><circle cx="45" cy="30" r="23" fill="#197250"/></>:
        <><path fill="#ffdcac" d="M8 24L57 5L90 20V68H8Z"/>
        {i===0?<><rect x="31" y="25" width="26" height="43" fill="#de4137"/><circle cx="51" cy="48" r="2" fill="white"/></>:
        <path d="M30 28h33v26H30zM46 28v26M30 41h33" fill="#3571e2" stroke="white" strokeWidth="3"/>}</>}
        <text x="6" y="76" fontSize="9" fill="white">00:{[12,24,36][i]}</text>
      </svg>)}</div>
    <div className="chips">{frames.map((name,i)=><button key={name} aria-pressed={frame===i} onClick={()=>select(i)}><FiSearch/>{name}</button>)}</div>
  </div>
}

function Code(){
  const [language,select]=useState(0)
  return <div className="preview code">
    <small>Sample code search</small>
    <div className="chips">{['Tanglish','Hinglish'].map((lang,i)=><button key={lang} aria-pressed={language===i} onClick={()=>select(i)}>{lang}</button>)}</div>
    <code># {language?'token check karo':'token check pannu'}<br/>def verify(token):<br/>&nbsp; return token in sessions</code>
    <div>Where is the token checked?</div>
    <b>↳ verify() · auth.py, lines 2–3</b>
  </div>
}

function Chart(){
  return <div className="preview chart">
    <small>Validation accuracy</small>
    {['Original labels','After CLIP cleanup'].map((label,i)=>
      <div key={label}>{label} <b>{i?'89.17':'48'}%</b><div style={{width:i?'89.17%':'48%'}}/></div>)}
  </div>
}

function AcousticModels(){
  const [spectrogram, setSpectrogram] = useState(false)
  return <div className="preview acoustic">
    <small>Compare detection methods</small>
    <div className="chips">
      <button aria-pressed={!spectrogram} onClick={()=>setSpectrogram(false)}>Isolation Forest</button>
      <button aria-pressed={spectrogram} onClick={()=>setSpectrogram(true)}>CNN autoencoder</button>
    </div>
    <div aria-live="polite">
      <h3>{spectrogram ? 'Log-Mel spectrograms' : 'MFCCs'}</h3>
      <p>{spectrogram
        ? 'The autoencoder reconstructs a time-frequency image of the sound. Larger reconstruction errors can indicate unusual machine noise.'
        : 'Mel-frequency cepstral coefficients capture the shape of the sound spectrum. Isolation Forest flags unusual feature patterns.'}</p>
    </div>
  </div>
}

const featured = [
  ['acousticsense-ai',<AcousticModels/>,'Upload a recording to check for unusual sounds in a fan, pump, valve or slide rail. Compare anomaly scores from two machine-specific models.','I evaluated the models using precision, recall, F1-score, ROC-AUC and confusion matrices, then deployed the dashboard on Streamlit Community Cloud.'],
  ['videoctrl-f',<Film/>,'Search video by describing a scene.','Adaptive sampling → SigLIP-2 embeddings → PostgreSQL HNSW index → ranked moments'],
  ['codemate',<Code/>,'Ask a question and trace the answer to a file, line or commit.','Code chunks and Git history → English comment normalization → ChromaDB retrieval → cited answer'],
  ['hostel-anomaly',<Chart/>,'Cleaning mislabeled training data raised validation accuracy by 41.17 percentage points.','CLIP label review → ResNet50 classification → screenshot alerts above 70% confidence']
]

function Description({project:p,summary,flow}){
  return <div>
    <small>{p.subtitle}</small>
    <h3>{p.title}</h3>
    <p>{summary || p.description}</p>
    <div className="tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
    {flow && <details><summary>How it works</summary><p>{p.description}</p><p>{flow}</p></details>}
    <a className="repo" href={p.github} target="_blank" rel="noreferrer"><FiGithub/> View repository ↗</a>
    {p.demo && <a className="repo" href={p.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
    {p.period && <time>{p.period}</time>}
  </div>
}

export default function Projects({more=false}){
  if(more) return <section><h2>More projects</h2><div className="grid">
    {projects.filter(p=>!featured.some(([id])=>id===p.id)).map(p=><article key={p.id} id={p.id}><Description project={p}/></article>)}
  </div></section>
  return <section id="projects">
    <small>Selected work</small><h2>Featured projects</h2>
    {featured.map(([id,preview,summary,flow])=><article className="feature" key={id} id={id}>
      {preview}<Description project={projects.find(p=>p.id===id)} summary={summary} flow={flow}/>
    </article>)}
  </section>
}