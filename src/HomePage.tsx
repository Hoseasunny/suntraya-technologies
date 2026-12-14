import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Boxes, Code2, Database, Layers3, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import './HomePage.css'

const services = [
  {
    number: '01',
    label: 'SOFTWARE DEVELOPMENT',
    title: 'Digital systems built around the way you work.',
    copy: 'From customer-facing websites to focused business applications, we turn real requirements into useful, maintainable software.',
    points: ['Websites and web applications', 'Business tools and workflow automation', 'APIs, integrations and product prototypes'],
    href: '/services/software-development',
    action: 'Explore software development',
    icon: Code2,
    visual: 'software',
  },
  {
    number: '02',
    label: 'DATA SOLUTIONS',
    title: 'Make your data useful, clear and dependable.',
    copy: 'Bring scattered information into shape, understand what it says and give your team a clearer basis for decisions.',
    points: ['Data preparation and transformation', 'Analytics, reporting and dashboards', 'Pipelines and database design'],
    href: '/services/data-solutions',
    action: 'Explore data solutions',
    icon: Database,
    visual: 'data',
  },
]

const stages = [
  ['01', 'Understand', 'Start with the people, problem and outcome.'],
  ['02', 'Define', 'Agree the scope, constraints and measures of success.'],
  ['03', 'Build', 'Develop in practical, reviewable increments.'],
  ['04', 'Validate', 'Test, document and hand over with clarity.'],
]

function HeroScene() {
  return (
    <div className="hero-scene" role="img" aria-label="A three-dimensional glass structure connecting software systems and data">
      <div className="scene-aura scene-aura-blue" />
      <div className="scene-aura scene-aura-orange" />
      <div className="scene-grid" />
      <div className="scene-orbit orbit-one"><span /></div>
      <div className="scene-orbit orbit-two"><span /></div>
      <div className="scene-orbit orbit-three"><span /></div>
      <div className="scene-platform platform-back" />
      <div className="scene-platform platform-front" />
      <div className="glass-cube">
        <div className="cube-face cube-front"><span className="cube-mark">S</span><small>SUNTRAYA / CORE</small></div>
        <div className="cube-face cube-back" />
        <div className="cube-face cube-left" />
        <div className="cube-face cube-right" />
        <div className="cube-face cube-top" />
        <div className="cube-face cube-bottom" />
      </div>
      <div className="scene-node node-code"><Code2 size={19}/><span>SOFTWARE</span><small>Build systems</small></div>
      <div className="scene-node node-data"><Database size={19}/><span>DATA</span><small>Find direction</small></div>
      <div className="scene-node node-flow"><Workflow size={18}/><span>CONNECTED</span><small>Useful outcomes</small></div>
      <div className="scene-glint glint-one" />
      <div className="scene-glint glint-two" />
      <div className="scene-caption"><span>FIG. 01</span><i /> CONNECTED BY PURPOSE</div>
    </div>
  )
}

function SoftwareVisual() {
  return (
    <div className="capability-visual software-visual" aria-hidden="true">
      <div className="visual-orbit visual-orbit-a" />
      <div className="visual-orbit visual-orbit-b" />
      <div className="software-window glass-surface">
        <div className="window-top"><span /><span /><span /><b>WORKSPACE / OVERVIEW</b></div>
        <div className="window-body">
          <div className="window-rail"><i /><i /><i /><i /></div>
          <div className="window-content">
            <small>YOUR DIGITAL WORKSPACE</small>
            <strong>Make work<br/>flow better.</strong>
            <div className="window-lines"><i /><i /><i /></div>
            <div className="window-widgets"><span /><span /><span /></div>
          </div>
        </div>
      </div>
      <div className="floating-chip chip-api"><Boxes size={15}/> API / INTEGRATION</div>
      <div className="visual-index">01 / ENGINEERED TO FIT</div>
    </div>
  )
}

function DataVisual() {
  return (
    <div className="capability-visual data-visual" aria-hidden="true">
      <div className="data-glass-panel glass-surface">
        <div className="data-panel-head"><span>INSIGHT / SIGNAL</span><b>LIVE VIEW</b></div>
        <div className="data-metric"><strong>DATA</strong><span>From scattered sources<br/>to a clearer picture.</span></div>
        <div className="data-bars">{[34,52,43,72,58,86,66,94,73,100,82,91].map((height,index)=><i key={index} style={{height:height+'%'}} />)}</div>
        <svg className="data-line" viewBox="0 0 360 110" preserveAspectRatio="none"><path d="M0 88 C35 76 48 84 76 57 S125 69 153 46 S198 60 226 31 S270 47 300 17 S338 29 360 6"/></svg>
        <div className="data-panel-foot"><span>PREPARE</span><i/><span>ANALYSE</span><i/><span>UNDERSTAND</span></div>
      </div>
      <div className="data-orb" />
      <div className="visual-index">02 / CLARITY FROM COMPLEXITY</div>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="home-experience">
      <section className="home-hero">
        <div className="hero-noise" aria-hidden="true" />
        <div className="hero-ambient-line ambient-line-one" aria-hidden="true" />
        <div className="hero-ambient-line ambient-line-two" aria-hidden="true" />
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <div className="hero-eyebrow"><span /> SOFTWARE &amp; DATA <i /> KENYA + BEYOND</div>
            <h1>Build what<br/>moves you <em>forward.</em></h1>
            <p className="hero-lead">We build practical software and turn complex data into clear direction—helping organisations improve how they work and move forward with confidence.</p>
            <div className="hero-actions">
              <Link className="home-button home-button-primary" to="/contact">Discuss a project <ArrowUpRight size={17}/></Link>
              <Link className="home-text-link" to="/services">Explore our capabilities <ArrowDownRight size={17}/></Link>
            </div>
            <div className="hero-proof"><span><b>01</b> SOFTWARE DEVELOPMENT</span><i/><span><b>02</b> DATA SOLUTIONS</span></div>
          </div>
          <HeroScene />
        </div>
        <a className="hero-scroll" href="#the-idea"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        <div className="hero-coordinate" aria-hidden="true">ST / DIGITAL SYSTEMS / 001</div>
      </section>

      <section className="home-intro" id="the-idea">
        <div className="section-marker"><span>01</span><i/> THE IDEA</div>
        <div className="home-intro-copy">
          <p className="home-overline">A TECHNOLOGY PARTNER FOR REAL-WORLD PROBLEMS</p>
          <h2>Technology should<br/>create <em>room to move.</em></h2>
          <div className="intro-detail"><p>Every organisation has friction: disconnected tools, repetitive work, information that is hard to trust or ideas waiting for the right digital foundation. We bring software engineering and data thinking together to address those challenges with focus.</p><Link to="/about" aria-label="Learn about SUNTRAYA"><ArrowUpRight size={19}/></Link></div>
        </div>
        <div className="intro-ghost" aria-hidden="true">ST.</div>
      </section>

      <section className="home-services">
        <div className="home-section-heading">
          <div><div className="section-marker"><span>02</span><i/> WHAT WE DO</div><h2>Two disciplines.<br/><em>One connected vision.</em></h2></div>
          <p>Choose the capability that best matches the challenge. We’ll work with you to understand the wider picture and define a sensible scope.</p>
        </div>
        <div className="home-service-list">
          {services.map((service) => {
            const Icon = service.icon
            return <article className={'home-service-row '+service.visual} key={service.number}>
              <div className="service-row-meta"><span>{service.number}</span><span>{service.label}</span><Icon size={21}/></div>
              <div className="service-row-main"><h3>{service.title}</h3><p>{service.copy}</p><ul>{service.points.map(point=><li key={point}>{point}</li>)}</ul><Link to={service.href}>{service.action}<ArrowUpRight size={16}/></Link></div>
              {service.visual === 'software' ? <SoftwareVisual/> : <DataVisual/>}
            </article>
          })}
        </div>
        <div className="service-bottom-note"><Workflow size={18}/><span>Software and data often work best when designed together.</span><Link to="/contact">Tell us what you’re solving <ArrowUpRight size={15}/></Link></div>
      </section>

      <section className="home-process">
        <div className="process-heading"><div className="section-marker"><span>03</span><i/> HOW WE WORK</div><h2>Clear thinking.<br/><em>Careful execution.</em></h2><p>Good delivery starts before the first line of code. We align on the problem, define what matters and keep the work visible as it develops.</p></div>
        <div className="process-stages">{stages.map(([number,title,description])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="home-work">
        <div className="home-section-heading"><div><div className="section-marker"><span>04</span><i/> SELECTED WORK</div><h2>Practice builds<br/><em>perspective.</em></h2></div><p>Selected independent and collaborative work. These examples show practical engineering interests and contributions—not SUNTRAYA client engagements.</p></div>
        <div className="home-work-grid">
          <article className="home-work-card"><div className="work-card-art maqts-art"><div className="work-art-grid"/><div className="work-art-top"><span>MAQTS / RESEARCH SYSTEM</span><span>01</span></div><div className="maqts-art-body"><div><small>SIMULATION ENVIRONMENT</small><b>Research.<br/>Evaluate.<br/><em>Improve.</em></b></div><div className="maqts-mini-chart">{[30,48,37,64,55,80,61,92,72,100,78,88].map((h,i)=><i key={i} style={{height:h+'%'}} />)}</div></div><div className="work-art-bottom"><span>MARKET DATA</span><span>RISK CONTROLS</span><span>OUTCOME EVALUATION</span></div></div><div className="work-card-copy"><div className="work-card-meta"><span>PERSONAL PROJECT</span><span>IN DEVELOPMENT</span></div><h3>MAQTS</h3><p>A modular research and simulation platform exploring market data, strategy evaluation and deterministic portfolio risk controls.</p><a href="https://github.com/Hoseasunny/MAQTS" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={15}/></a></div></article>
          <article className="home-work-card"><div className="work-card-art mama-art"><div className="work-art-top"><span>MAMACARE / DIGITAL HEALTH</span><span>02</span></div><div className="mama-interface glass-surface"><div className="mama-interface-nav"><b>m.</b><span>CARE DASHBOARD</span><i/></div><div className="mama-interface-content"><div className="mama-calendar"><small>APPOINTMENT</small><b>Care, connected.</b><span>Reminder centre</span><i/><i/><i/></div><div className="mama-notice"><span>●</span><b>Appointment reminder</b><small>Persistent in-app notification</small><em>VIEW DETAILS ↗</em></div></div></div><div className="work-art-bottom">COLLABORATIVE CONTRIBUTION / NOT A CLIENT CASE STUDY</div></div><div className="work-card-copy"><div className="work-card-meta"><span>COLLABORATIVE PROJECT</span><span>MERGED CONTRIBUTION</span></div><h3>MamaCare</h3><p>Contributed persistent in-app appointment notifications, including authenticated API work and a dashboard notification centre.</p><a href="https://github.com/Hoseasunny/mamacare" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={15}/></a></div></article>
        </div>
        <div className="work-view-all"><Link to="/work">View selected work <ArrowRight size={16}/></Link></div>
      </section>

      <section className="home-cta">
        <div className="cta-light cta-light-blue" aria-hidden="true"/><div className="cta-light cta-light-orange" aria-hidden="true"/>
        <div className="cta-content"><div className="section-marker"><span>05</span><i/> START A CONVERSATION</div><h2>Have a problem<br/>worth <em>solving?</em></h2><p>Tell us what you’re trying to achieve. We’ll start by understanding the challenge and whether we can help.</p><Link className="home-button home-button-primary" to="/contact">Let’s talk about your project <ArrowUpRight size={17}/></Link></div>
        <div className="cta-aside"><span>SOFTWARE DEVELOPMENT</span><i/><span>DATA SOLUTIONS</span><i/><span>THOUGHTFUL ENGINEERING</span></div>
      </section>
    </main>
  )
}
