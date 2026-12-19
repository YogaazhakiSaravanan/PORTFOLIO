import {useEffect,useState} from 'react'
import {FiArrowUpRight,FiMoon,FiSun,FiMenu,FiX,FiSearch} from 'react-icons/fi'
import {profile} from '../data/portfolioData'
import './Navbar.css'

const links={projects:'Projects',work:'Experience',skills:'Skills',research:'Research',about:'About',contact:'Contact'}
export default function Navbar({theme,toggleTheme}){
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('')
  useEffect(()=>{
    function update(){
      const max=document.documentElement.scrollHeight-innerHeight
      document.documentElement.style.setProperty('--progress',scrollY/Math.max(1,max))
      setActive(scrollY>=max-2?'contact':Object.keys(links).filter(id=>document.getElementById(id).getBoundingClientRect().top<160).pop())
    }
    update()
    window.addEventListener('scroll',update)
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <div className="wrap top">
      <a className="brand" href="#hero" onClick={()=>setOpen(false)}>YS<span>.</span></a>
      <nav className={open?'shown':''}>{Object.entries(links).map(([id,name])=>
        <a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{name}</a>)}</nav>
      <a href="#search" aria-label="Search portfolio" onClick={()=>setOpen(false)}><FiSearch/></a>
      <button aria-label="Switch theme" onClick={toggleTheme}>{theme==='dark'?<FiSun/>:<FiMoon/>}</button>
      <a className="secondary" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume <FiArrowUpRight/></a>
      <button className="menu" aria-label="Navigation menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button>
    </div>
  </header>
}