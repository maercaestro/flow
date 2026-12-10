import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Play, MapPin, ListChecks, Layers3, Clock3, GitBranch, Plus, Mail } from 'lucide-react'
import { siteContent as c } from './data/siteContent'
import { Header, Footer, Kicker } from './components/Layout'
import { HeroFootage } from './components/Evidence'
import { VisionScene } from './components/VisionScene'
import './styles.css'

function Hero() {
  const h = c.hero
  return <section className="hero"><div className="wrap hero-grid">
    <div><Kicker>{h.eyebrow}</Kicker><h1>{h.headline} <em>{h.emphasis}</em></h1><p className="hero-copy">{h.body}</p>
    <div className="actions"><a className="btn primary" href="#solution">{h.primary}<ArrowUpRight size={18}/></a><a className="demo-link" href="#demo"><Play size={15}/>Watch demo</a></div>
    <div className="status"><MapPin size={15}/><span>{h.status}</span></div></div>
    <VisionScene/>
  </div></section>
}

function Problem() {
  const icons = [ListChecks, Layers3, Clock3, GitBranch]
  return <section className="wrap section"><Kicker>{c.problem.label}</Kicker><h2>{c.problem.title}</h2><p className="story-intro">{c.problem.story}</p><div className="problem-grid">{c.problem.points.map(([title, body], i) => {
    const Icon = icons[i]
    return <article key={title}><Icon size={26} strokeWidth={1.65}/><h3>{title}</h3><p>{body}</p></article>
  })}</div></section>
}

function Solution() {
  const s = c.solution
  return <section id="solution" className="soft"><div className="wrap section split">
    <div><Kicker>{s.label}</Kicker><h2>{s.title}</h2><p className="lead">{s.intro}</p><HeroFootage data={c.hero}/></div><div>
      {s.steps.map(([title, body]) => <article className="step" key={title}><h3>{title}</h3><p>{body}</p></article>)}
      <div className="accordions">{s.details.map(([title, list]) => <details key={title}><summary>{title}<Plus size={18}/></summary><ul>{list.map(item => <li key={item}>{item}</li>)}</ul></details>)}</div>
      <p className="limit">{s.limit}</p>
    </div></div></section>
}

function UseCases() {
  const { label, title, intro, examples } = c.useCases
  return <section id="use-cases" className="wrap section">
    <Kicker>{label}</Kicker><h2>{title}</h2><p className="story-intro">{intro}</p>
    <div className="use-cases">{examples.map(([sector, question, story]) =>
      <article key={sector}><p className="sector">{sector}</p><h3>{question}</h3><p>{story}</p></article>
    )}</div>
  </section>
}

function FirstConversation() {
  const { title, intro, questions } = c.pilot
  return <section className="wrap section split">
    <div><h2>{title}</h2><p className="lead">{intro}</p></div>
    <div>{questions.map(([question, answer]) =>
      <article className="step" key={question}><h3>{question}</h3><p>{answer}</p></article>
    )}</div>
  </section>
}

function IndustryInterest() {
  const { title, companies } = c.industry
  return <section id="industry" className="industry"><div className="wrap section">
    <h2>{title}</h2>
    <ul>{companies.map(({ name, logo }) => <li key={name}><img src={logo} alt={name} loading="lazy" /></li>)}</ul>
  </div></section>
}

function App() {
  return <div id="top"><a className="skip" href="#main">Skip to content</a><Header/><main id="main"><Hero/><IndustryInterest/><Problem/><Solution/><UseCases/><FirstConversation/>
    <section id="contact" className="contact"><div className="wrap section"><Kicker>{c.contact.label}</Kicker><h2>{c.contact.title}</h2><p>{c.contact.text}</p><div className="actions"><a className="btn primary" href={'mailto:' + c.contact.email}><Mail size={18}/>{c.contact.button}</a>{c.contact.linkedin && <a href={c.contact.linkedin}>LinkedIn</a>}</div>
      <ul className="contact-emails">{[c.contact.email, ...c.contact.additionalEmails].map(email =>
        <li key={email}><a className="email" href={'mailto:' + email}>{email}</a></li>
      )}</ul>
    </div></section>
    </main><Footer/></div>
}

createRoot(document.getElementById('root')).render(<App/>)
