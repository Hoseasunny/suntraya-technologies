import { ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Code2, Database, Layers3, Workflow } from 'lucide-react'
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
    className: 'software',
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
    className: 'data',
  },
]

const stages = [
  ['01', 'Understand', 'Start with the people, problem and outcome.'],
  ['02', 'Define', 'Agree the scope, constraints and measures of success.'],
  ['03', 'Build', 'Develop in practical, reviewable increments.'],
  ['04', 'Validate', 'Test, document and hand over with clarity.'],
]

function SystemVisual() {
  return (
    <div className="system-visual" role="img" aria-label="Illustration showing software, connected data and useful business outcomes">
      <div className="system-visual-top"><span><i /> SYSTEMS IN MOTION</span><span>ST / 001</span></div>
      <div className="system-canvas">
        <svg className="system-lines" viewBox="0 0 600 440" fill="none" aria-hidden="true">
          <path className="signal signal-one" d="M95 220H205C235 220 235 112 275 112H380" />
          <path className="signal signal-two" d="M95 220H205C235 220 235 330 275 330H380" />
          <path className="signal signal-three" d="M380 112H445C475 112 475 220 510 220" />
          <path className="signal signal-four" d="M380 330H445C475 330 475 220 510 220" />
          <circle cx="205" cy="220" r="5" /><circle cx="380" cy="112" r="5" /><circle cx="380" cy="330" r="5" />
        </svg>
        <div className="system-node node-source"><span className="node-icon"><Layers3 size={19}/></span><b>INPUT</b><small>Business needs</small></div>
        <div className="system-node node-software"><span className="node-icon"><Code2 size={19}/></span><b>SOFTWARE</b><small>Useful systems</small></div>
        <div className="system-node node-data"><span className="node-icon"><Database size={19}/></span><b>DATA</b><small>Clear information</small></div>
        <div className="system-node node-outcome"><span className="node-icon"><BarChart3 size={19}/></span><b>OUTCOME</b><small>Better decisions</small></div>
        <div className="system-core"><span className="core-orbit" /><span className="core-mark">S</span><small>THOUGHTFUL<br/>ENGINEERING</small></div>
      </div>
      <div className="system-visual-bottom"><span>SOFTWARE <i/> DATA <i/> PROGRESS</span><span>BUILT WITH INTENTION</span></div>
    </div>
  )
}

function SoftwareVisual() {
  return <div className="service-art software-art" aria-hidden="true">
    <div className="browser-frame"><div className="browser-bar"><i/><i/><i/><span>workspace.suntraya</span></div><div className="browser-content"><div className="browser-sidebar"><b>S.</b><i/><i/><i/><i/></div><div className="browser-main"><small>OVERVIEW / WORKSPACE</small><b>Make work flow.</b><span className="browser-line long"/><span className="browser-line"/><div className="browser-widgets"><i/><i/><i/></div><div className="browser-action"/></div></div></div>
    <span className="art-index">01 / BUILD</span>
  </div>
}

function DataVisual() {
  return <div className="service-art data-art" aria-hidden="true">
    <div className="data-art-head"><span>PERFORMANCE / OVERVIEW</span><b>01—04</b></div>
    <div className="data-art-number"><strong>DATA</strong><span>From scattered sources<br/>to a clearer picture.</span></div>
    <div className="data-chart"><div className="chart-y"><i/><i/><i/><i/></div><div className="chart-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><svg viewBox="0 0 360 110" preserveAspectRatio="none"><path d="M0 85 C40 72 48 82 78 55 S125 66 153 44 S200 58 226 29 S270 45 300 16 S338 28 360 4" /></svg></div>
    <div className="data-art-foot"><span>PREPARE</span><i/><span>ANALYSE</span><i/><span>UNDERSTAND</span></div>
  </div>
}

export default function HomePage() {
  return (
    <div className="home-experience">
      <section className="home-hero">
        <div className="hero-ambient" aria-hidden="true"><span/><span/><span/></div>
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <div className="eyebrow"><span/> SOFTWARE &amp; DATA / KENYA + BEYOND</div>
            <h1>Make technology<br/>work <em>for what’s next.</em></h1>
            <p className="hero-lead">We build practical software and turn complex data into clear direction—helping organisations improve how they work and move forward with confidence.</p>
            <div className="hero-actions">
              <Link className="home-button home-button-primary" to="/contact">Discuss a project <ArrowUpRight size={17}/></Link>
              <Link className="home-text-link" to="/services">Explore our capabilities <ArrowDownRight size={17}/></Link>
            </div>
            <div className="hero-proof"><span>01 <b>SOFTWARE</b></span><i/><span>02 <b>DATA SOLUTIONS</b></span></div>
          </div>
          <SystemVisual />
        </div>
        <div className="hero-footnote"><span>INDEPENDENT THINKING. PRACTICAL ENGINEERING.</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
      </section>

      <section className="home-intro">
        <div className="home-section-index">01 <span> / THE IDEA</span></div>
        <div className="home-intro-copy">
          <p className="home-overline">A TECHNOLOGY PARTNER FOR REAL-WORLD PROBLEMS</p>
          <h2>Good technology<br/>creates <em>room to move.</em></h2>
          <div className="intro-detail"><p>Every organisation has friction: disconnected tools, repetitive work, information that is hard to trust or ideas waiting for the right digital foundation. We bring software engineering and data thinking together to address those challenges with focus.</p><Link to="/about" aria-label="Learn about SUNTRAYA"><ArrowUpRight size={19}/></Link></div>
        </div>
      </section>

      <section className="home-services">
        <div className="home-section-heading">
          <div><div className="home-section-index">02 <span> / WHAT WE DO</span></div><h2>Two disciplines.<br/><em>Connected by purpose.</em></h2></div>
          <p>Choose the capability that best matches the challenge. We’ll work with you to understand the wider picture and define a sensible scope.</p>
        </div>
        <div className="home-service-list">
          {services.map((service) => {
            const Icon = service.icon
            return <article className={`home-service-row ${service.className}`} key={service.number}>
              <div className="service-row-meta"><span>{service.number}</span><span>{service.label}</span><Icon size={21}/></div>
              <div className="service-row-main"><h3>{service.title}</h3><p>{service.copy}</p><ul>{service.points.map(point=><li key={point}>{point}</li>)}</ul><Link to={service.href}>{service.action}<ArrowUpRight size={16}/></Link></div>
              {service.className === 'software' ? <SoftwareVisual/> : <DataVisual/>}
            </article>
          })}
        </div>
        <div className="service-bottom-note"><Workflow size={18}/><span>Need both? Software and data often work best when designed together.</span><Link to="/contact">Tell us what you’re solving <ArrowUpRight size={15}/></Link></div>
      </section>

      <section className="home-process">
        <div className="process-heading"><div className="home-section-index">03 <span> / HOW WE WORK</span></div><h2>Clear thinking.<br/><em>Careful execution.</em></h2><p>Good delivery starts before the first line of code. We align on the problem, define what matters and keep the work visible as it develops.</p></div>
        <div className="process-stages">{stages.map(([number,title,description])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="home-work">
        <div className="home-section-heading"><div><div className="home-section-index">04 <span> / SELECTED WORK</span></div><h2>Practice builds<br/><em>perspective.</em></h2></div><p>Selected independent and collaborative work. These examples show practical engineering interests and contributions—not SUNTRAYA client engagements.</p></div>
        <div className="home-work-grid">
          <article className="home-work-card"><div className="work-card-art maqts-art"><div className="maqts-art-top"><span>MAQTS / RESEARCH SYSTEM</span><span>01</span></div><div className="maqts-art-body"><div><small>SIMULATION ENVIRONMENT</small><b>Research.<br/>Evaluate.<br/><em>Improve.</em></b></div><div className="maqts-mini-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><div className="maqts-art-bottom"><span>MARKET DATA</span><span>RISK CONTROLS</span><span>OUTCOME EVALUATION</span></div></div><div className="work-card-copy"><div className="work-card-meta"><span>PERSONAL PROJECT</span><span>IN DEVELOPMENT</span></div><h3>MAQTS</h3><p>A modular research and simulation platform exploring market data, strategy evaluation and deterministic portfolio risk controls.</p><a href="https://github.com/Hoseasunny/MAQTS" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={15}/></a></div></article>
          <article className="home-work-card"><div className="work-card-art mama-art"><div className="mama-art-top"><span>MAMACARE / DIGITAL HEALTH</span><span>02</span></div><div className="mama-interface"><div className="mama-interface-nav"><b>m.</b><span>CARE DASHBOARD</span><i/></div><div className="mama-interface-content"><div className="mama-calendar"><small>APPOINTMENT</small><b>Care, connected.</b><span>Reminder centre</span><i/><i/><i/></div><div className="mama-notice"><span>●</span><b>Appointment reminder</b><small>Persistent in-app notification</small><em>VIEW DETAILS ↗</em></div></div></div><div className="mama-art-bottom">COLLABORATIVE CONTRIBUTION / NOT A CLIENT CASE STUDY</div></div><div className="work-card-copy"><div className="work-card-meta"><span>COLLABORATIVE PROJECT</span><span>MERGED CONTRIBUTION</span></div><h3>MamaCare</h3><p>Contributed persistent in-app appointment notifications, including authenticated API work and a dashboard notification centre.</p><a href="https://github.com/Hoseasunny/mamacare" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={15}/></a></div></article>
        </div>
        <div className="work-view-all"><Link to="/work">View selected work <ArrowRight size={16}/></Link></div>
      </section>

      <section className="home-cta">
        <div className="cta-grid" aria-hidden="true"/>
        <div className="cta-content"><div className="home-section-index">05 <span> / START A CONVERSATION</span></div><h2>Have a problem<br/>worth <em>solving?</em></h2><p>Tell us what you’re trying to achieve. We’ll start by understanding the challenge and whether we can help.</p><Link className="home-button home-button-primary" to="/contact">Let’s talk about your project <ArrowUpRight size={17}/></Link></div>
        <div className="cta-aside"><span>SOFTWARE DEVELOPMENT</span><i/><span>DATA SOLUTIONS</span><i/><span>THOUGHTFUL ENGINEERING</span></div>
      </section>
    </div>
  )
}
