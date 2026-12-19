import {credentials,certifications,profile} from '../data/portfolioData'

export default function Certifications(){
  const chapter=credentials[2]
  const summer=certifications.find(c=>c.issuer==='Amazon')
  return <>
    <section id="research">
      <small>Research · Book chapter · {chapter.period}</small>
      <h2>{chapter.title}</h2><p>{chapter.detail}</p>
    </section>
    <section id="credentials">
      <h2>Education & credentials</h2>
      {credentials.slice(0,2).map(c=><div className="row" key={c.title}>
        <div className="when">{c.period}</div><div><h3>{c.title}</h3><p>{c.detail}</p></div>
      </div>)}
      <h3><a href={summer.url}>{summer.title} ↗</a></h3>
      <details><summary>Certifications</summary>
        {certifications.filter(c=>c!==summer).map(c=><a className="result" href={c.url} key={c.title}>{c.title} · {c.issuer} ↗</a>)}
      </details>
    </section>
    <section id="about"><small>{profile.location}</small><h2>About me</h2>
      <p>I'm a final-year AI &amp; ML engineering student at KPR Institute of Engineering and Technology. I like working across the stack, from choosing how to represent a video frame to building the API and interface that let someone find it.</p>
      <p>My internships have taken me from Java and Spring Boot to Python services and AI features for team messaging.</p>
    </section>
  </>
}