import {skillCategories} from '../data/portfolioData'
import {FiCode,FiCpu,FiLayers,FiGlobe,FiDatabase,FiTool} from 'react-icons/fi'

const icons=[FiCode,FiCpu,FiLayers,FiGlobe,FiDatabase,FiTool]
export default function Skills({onSearch}){
  return <section id="skills"><small>Choose a skill to search my work</small><h2>Technical skills</h2>
    <div className="grid">{skillCategories.map(({title,items},i)=>{
      const Icon=icons[i]
      return <article key={title}><h3><Icon/> {title}</h3><div className="chips">
        {items.split(', ').map(item=><button key={item} onClick={()=>onSearch(item)}>{item}</button>)}
      </div></article>
    })}</div>
  </section>
}