import portrait from '../assets/yogaazhaki.jpeg'
import {FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail} from 'react-icons/fi'
import {profile, stats, projects} from '../data/portfolioData'
import './Hero.css'

export default function Hero(){
  return <>
    <section id="hero">
      <div>
        <small><i/> Open to opportunities</small>
        <h1>Yogaazhaki S<span>.</span></h1>
        <h2>AI/ML Engineer <span>&amp;</span><br/>Full-Stack Developer</h2>
        <p>I build search systems that find moments in video, explain codebases and turn unstructured data into useful answers.</p>
        <div className="actions">
          <a className="primary" href="#projects">Explore work <FiArrowDown/></a>
          <a className="secondary" href={profile.resumeUrl} download="Yogaazhaki-S-Resume.pdf"><FiDownload/> Download resume</a>
        </div>
        <div className="social">
          <a href={profile.socials.github}><FiGithub/> GitHub</a>
          <a href={profile.socials.linkedin}><FiLinkedin/> LinkedIn</a>
          <a href={'mailto:'+profile.email}><FiMail/> Email</a>
        </div>
      </div>
      <div className="portrait">
        <img src={portrait} alt="Yogaazhaki S" width="864" height="818" fetchPriority="high" />
      </div>
    </section>
    <div className="stats">
      {[stats[0],stats[1],{value:projects.length,label:'Projects'},stats[2]].map(s=>
        <div key={s.label}><b>{s.value}</b>{s.label}</div>)}
    </div>
  </>
}