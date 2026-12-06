import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Atom, BrainCircuit,
  Code2, Database, Fingerprint, Globe2, Menu, Network, ShieldCheck,
  Sparkles, X, Zap,
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Software engineering',
    description: 'Thoughtful digital products, web platforms and software systems built around real problems.',
    tags: ['Product development', 'Web platforms', 'Systems'],
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'Artificial intelligence',
    description: 'Intelligent capabilities that help people and organisations make better use of information.',
    tags: ['Applied AI', 'Machine learning', 'Intelligent tools'],
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description: 'A security-minded approach to protecting digital environments, data and connected systems.',
    tags: ['Security engineering', 'Risk awareness', 'Resilience'],
  },
  {
    number: '04',
    icon: Database,
    title: 'Data science & analytics',
    description: 'Turning complex data into clearer understanding, useful insight and informed decisions.',
    tags: ['Data analysis', 'Visualisation', 'Decision support'],
  },
  {
    number: '05',
    icon: Network,
    title: 'Automation & robotics',
    description: 'Exploring connected systems and automation that make processes more capable and efficient.',
    tags: ['Workflow automation', 'Connected systems', 'Robotics'],
  },
  {
    number: '06',
    icon: Globe2,
    title: 'Digital solutions',
    description: 'Practical technology experiences designed to connect services, people and opportunities.',
    tags: ['Digital experiences', 'Integration', 'Technology strategy'],
  },
]

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <svg className={compact ? 'brand-mark compact' : 'brand-mark'} viewBox="0 0 100 100" role="img" aria-label="SUNTRAYA sunrise S mark">
      <defs>
        <linearGradient id="s-blue" x1="12%" y1="5%" x2="88%" y2="95%">
          <stop offset="0%" stopColor="#2587ff" />
          <stop offset="100%" stopColor="#073cba" />
        </linearGradient>
      </defs>
      <path d="M70 27 C60 12 34 13 22 27 C8 44 20 54 42 57 C62 60 76 67 69 81 C62 95 39 96 23 85"
        fill="none" stroke="url(#s-blue)" strokeWidth="13" strokeLinecap="round" />
      <path d="M19 75 C35 79 57 72 70 58" fill="none" stroke="#ff920e" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M47 20 A21 21 0 0 1 81 30" fill="none" stroke="#ff920e" strokeWidth="5" strokeLinecap="round" />
      <path d="M64 10 L65 2 M76 13 L82 5 M53 13 L47 6 M85 22 L94 19" stroke="#ff920e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="66" cy="19" r="5" fill="#ff920e" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        An independent technology company in the making
        <span className="announcement-right">Ideas into intelligent solutions <ArrowUpRight size={13} /></span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="SUNTRAYA Technologies home">
          <BrandMark />
          <span className="brand-type">
            <strong>SUNTRAYA</strong>
            <small>TECHNOLOGIES</small>
          </span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>Our thinking</a>
          <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
          <a href="#principles" onClick={closeMenu}>Principles</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Start a conversation <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><span /> TECHNOLOGY WITH INTENTION</div>
            <h1>Build what<br />moves <em>tomorrow.</em></h1>
            <p className="hero-lede">We bring software, intelligence and thoughtful engineering together to turn complex challenges into meaningful possibilities.</p>
            <div className="hero-actions">
              <a className="button button-orange" href="#capabilities">Explore our capabilities <ArrowUpRight size={17} /></a>
              <a className="text-link light-link" href="#about">Discover SUNTRAYA <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-footnote"><span className="hero-line" /> BUILDING INTELLIGENCE. CREATING POSSIBILITIES.</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-sun"><span /><span /><span /><span /><span /><span /></div>
            <div className="art-core"><BrandMark compact /></div>
            <div className="art-coordinate coord-top">01 / VISION</div>
            <div className="art-coordinate coord-bottom">POSSIBILITY IS A STARTING POINT</div>
            <div className="art-cross cross-one" />
            <div className="art-cross cross-two" />
          </div>
          <div className="hero-index"><span>01</span><i /> A NEW KIND OF POSSIBILITY</div>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-kicker"><span>01</span> / WHO WE ARE</div>
          <div className="intro-content">
            <h2>Technology should do more than work.<br /><span>It should move things forward.</span></h2>
            <div className="intro-bottom">
              <p>SUNTRAYA is an emerging technology company exploring the intersection of intelligent software, secure systems and human possibility. We believe the best technology starts with understanding the problem — then building with purpose.</p>
              <a className="round-link" href="#principles" aria-label="Read our principles"><ArrowDownRight /></a>
            </div>
          </div>
        </section>

        <section className="capabilities section-wrap" id="capabilities">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>02</span> / WHAT WE EXPLORE</div>
              <h2>Connected capabilities.<br /><span>One forward direction.</span></h2>
            </div>
            <p>Different disciplines. Shared curiosity. A practical focus on creating technology that makes a difference.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <article className="service-item" key={service.number}>
                  <div className="service-top"><span>{service.number}</span><Icon size={23} strokeWidth={1.6} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="service-arrow"><ArrowUpRight size={18} /></div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="manifesto" id="principles">
          <div className="manifesto-pattern" />
          <div className="manifesto-inner">
            <div className="section-kicker kicker-orange"><span>03</span> / WHAT GUIDES US</div>
            <div className="manifesto-layout">
              <h2>Progress is<br />never <em>accidental.</em></h2>
              <div className="principles-list">
                <div><span>01</span><strong>Think deeply.</strong><p>Understand the challenge before reaching for a solution.</p></div>
                <div><span>02</span><strong>Build responsibly.</strong><p>Make security, usefulness and trust part of the process.</p></div>
                <div><span>03</span><strong>Keep moving.</strong><p>Stay curious, learn continuously and improve what comes next.</p></div>
              </div>
            </div>
            <div className="manifesto-bottom"><span>CLARITY IN THINKING. PURPOSE IN BUILDING.</span><Sparkles size={19} /></div>
          </div>
        </section>

        <section className="closing section-wrap" id="contact">
          <div className="closing-symbol"><BrandMark /></div>
          <div className="closing-copy">
            <div className="section-kicker"><span>04</span> / THE NEXT CHAPTER</div>
            <h2>Possibility is<br /><span>worth building.</span></h2>
            <p>We are at the beginning of the journey. If you share an interest in technology, thoughtful problem-solving or building something meaningful, stay connected as SUNTRAYA takes shape.</p>
            <a className="button button-blue" href="https://github.com/Hoseasunny/suntraya-technologies" target="_blank" rel="noreferrer">Follow our progress on GitHub <ArrowUpRight size={17} /></a>
          </div>
          <div className="closing-stamp"><Atom size={30} /><span>IDEAS<br />IN MOTION</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home"><BrandMark compact /><span>SUNTRAYA <small>TECHNOLOGIES</small></span></a>
        <p>Building Intelligence. Creating Possibilities.</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SUNTRAYA TECHNOLOGIES. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </>
  )
}

export default App
