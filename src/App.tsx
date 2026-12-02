import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { AsciiPortrait } from './components/AsciiPortrait';
import { CaseStudy } from './components/CaseStudy';
import { ProjectArtwork } from './components/ProjectArtwork';
import { projects, researchTopics, skillGroups, type Project } from './data';

const navItems = [
  ['about', 'ABOUT'],
  ['skills', 'SKILLS'],
  ['projects', 'PROJECTS'],
  ['experience', 'EXPERIENCE'],
  ['research', 'RESEARCH'],
  ['contact', 'CONTACT'],
];

function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [terminalHistory, setTerminalHistory] = useState<string[]>(['humraz@portfolio:~$ help', 'commands: help · about · projects · skills · contact · github · clear']);
  const terminalInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-section]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    sections.forEach((section) => observer.observe(section));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      revealObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!terminalOpen) return;
    const timer = window.setTimeout(() => terminalInput.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTerminalOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [terminalOpen]);

  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);
  const year = useMemo(() => new Date().getFullYear(), []);

  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = new FormData(form).get('command')?.toString().trim() ?? '';
    const command = input.toLowerCase();
    if (!command) return;
    if (command === 'clear') {
      setTerminalHistory([]);
      form.reset();
      return;
    }

    const answers: Record<string, string> = {
      help: 'commands: help · about · projects · skills · contact · github · clear',
      about: 'Muhammed Humraz H. — Full Stack Developer, AI/ML enthusiast, Flutter developer. Kerala, India.',
      projects: `featured: ${projects.map((project) => project.title).join(' · ')}`,
      skills: skillGroups.map((group) => `${group.title}: ${group.items.join(', ')}`).join(' | '),
      contact: 'Find me on LinkedIn: linkedin.com/in/muhammed-humraz-283a5435b/',
      github: 'github.com/mhd-humraz',
    };
    setTerminalHistory((history) => [...history, `humraz@portfolio:~$ ${input}`, answers[command] ?? `command not found: ${input}`]);
    form.reset();
  };

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Muhammed Humraz home">MH<span>.</span></a>
        <nav className={mobileMenuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <button className="terminal-trigger mono" onClick={() => setTerminalOpen(true)} aria-label="Open portfolio terminal">[ <span>CLI</span> ]</button>
        <button className="menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}>
          <span /><span />
        </button>
      </header>

      <main>
        <section className="hero" id="top" data-section>
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-topline mono"><span>INDEPENDENT DEVELOPER / PORTFOLIO</span><span>KERALA, INDIA&nbsp;&nbsp; 10° 08′ N</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">MUHAMMED HUMRAZ H.</p>
              <h1>Dream.<br />Build.<br /><span>Innovate.</span></h1>
              <p className="hero-role">Full Stack Developer<br />AI/ML Enthusiast · Flutter Developer</p>
              <p className="hero-description">I build useful software and explore the ideas behind it — from interfaces to intelligent systems.</p>
              <a className="text-link" href="#projects">EXPLORE MY WORK <span>↘</span></a>
              <div className="hero-location mono"><span className="status-dot" /> AVAILABLE FOR WHAT&apos;S NEXT <span className="location-separator">/</span> KERALA, INDIA</div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-topnote mono"><span>FIG. 01</span><span>PORTRAIT / ASCII FIELD</span></div>
              <AsciiPortrait />
              <div className="portrait-bottomnote mono"><span>MOVE NEAR THE PORTRAIT TO INTERACT</span><span>01 — 03</span></div>
            </div>
            <aside className="hero-aside mono">
              <span className="aside-marker">[ 01 / 03 ]</span>
              <div className="aside-rule" />
              <p>A SMALL DISTURBANCE.<br />A DIFFERENT PATTERN.</p>
              <span className="aside-coordinate">10.08° N<br />76.35° E</span>
            </aside>
          </div>
          <a className="scroll-cue mono" href="#about"><span className="scroll-line" />SCROLL TO DISCOVER</a>
          <span className="hero-index mono">MH—001</span>
        </section>

        <section className="section about-section" id="about" data-section>
          <SectionHeading index="01" title="A little about me" note="A PRACTICE OF MAKING" />
          <div className="about-layout">
            <p className="about-lead reveal">I like understanding how things work, then making them <em>work for someone.</em></p>
            <div className="about-copy reveal">
              <p>I’m Muhammed Humraz, a BCA student at MESCAS, Edathala under Mahatma Gandhi University. My work moves between full-stack applications, Flutter projects and experiments in machine learning and computer vision.</p>
              <p>I enjoy tracing a product from the first interaction down to the data flow underneath it. That means caring about the interface, the model or API behind it, and the limitations a solution should be honest about.</p>
              <p>I’m especially interested in technology that can make a practical difference — including accessibility tools — and in learning by building, testing and refining real software.</p>
            </div>
            <div className="about-stamp mono reveal"><span>IDEAS → SYSTEMS</span><b>BUILD<br />WITH INTENT</b><span>KERALA / IN</span></div>
          </div>
        </section>

        <section className="section skills-section" id="skills" data-section>
          <SectionHeading index="02" title="Tools & thinking" note="A WORKING TOOLKIT" />
          <p className="section-intro reveal">A collection of technologies and engineering concepts I use or explore across my work. No scorecards — just the tools behind the experiments.</p>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group reveal" key={group.title} style={{ transitionDelay: `${index * 45}ms` }}>
                <h3 className="mono">{group.title}<span>/{String(index + 1).padStart(2, '0')}</span></h3>
                <div className="tag-list">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects" data-section>
          <SectionHeading index="03" title="Selected work" note="BUILT / TESTED / LEARNED" />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-row project-row-${project.visual} reveal`} key={project.id}>
                <div className="project-meta mono"><span>PROJECT / {project.id}</span><span>{project.category}</span></div>
                <div className="project-content">
                  <div className="project-description">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    <div className="project-actions">
                      <button className="text-link" onClick={() => setSelectedProject(project)}>VIEW CASE STUDY <span>↗</span></button>
                      <a className="text-link quiet-link" href={project.github} target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
                      {project.demo && <a className="text-link quiet-link" href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <span>↗</span></a>}
                    </div>
                  </div>
                  <button className="art-button" onClick={() => setSelectedProject(project)} aria-label={`Open ${project.title} case study`}>
                    <ProjectArtwork project={project} />
                  </button>
                </div>
                {index < projects.length - 1 && <div className="project-divider" />}
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience" data-section>
          <SectionHeading index="04" title="Learning by doing" note="EDUCATION / PRACTICE" />
          <p className="section-intro reveal">A grounded snapshot of my current path. I’m keeping roles and milestones specific to what can be verified.</p>
          <div className="timeline">
            <TimelineItem index="01" label="EDUCATION" title="Bachelor of Computer Applications" detail="MESCAS, Edathala · Mahatma Gandhi University (MGU)" />
            <TimelineItem index="02" label="PROJECT PRACTICE" title="Building across software domains" detail="Full-stack applications, computer-vision workflows and offline-first mobile software." />
          </div>
          <p className="verification-note mono">EMPLOYMENT, EVENT AND PARTICIPATION DETAILS ARE NOT LISTED WITHOUT CONFIRMATION.</p>
        </section>

        <section className="section community-section" id="community" data-section>
          <SectionHeading index="05" title="Community & leadership" note="CREDIT THE WORK, NOT THE TITLE" />
          <div className="community-content reveal">
            <p className="community-lead">Good work is often shared work.</p>
            <p>Specific community roles, dates and event contributions still need confirmation, so I’m not assigning titles or claiming activities here. When verified, this space can recognize the people and work behind them accurately.</p>
            <span className="mono">DETAILS TO CONFIRM / NO CURRENT ROLE CLAIMED</span>
          </div>
        </section>

        <section className="section milestones-section" id="milestones" data-section>
          <SectionHeading index="06" title="Milestones" note="EVIDENCE OVER HYPE" />
          <div className="milestone-line reveal"><span className="milestone-symbol">—</span><p>Hackathon, CTF and presentation records are intentionally omitted until their details can be verified.</p><span className="mono">TO BE CONFIRMED</span></div>
        </section>

        <section className="section research-section" id="research" data-section>
          <SectionHeading index="07" title="Questions I’m exploring" note="INTERESTS / NOT CLAIMS OF PUBLICATION" />
          <div className="research-layout">
            <p className="research-lead reveal">The edge between a useful system and an interesting idea is where I like to spend time.</p>
            <div className="research-topics reveal">{researchTopics.map((topic, index) => <span key={topic}><i>{String(index + 1).padStart(2, '0')}</i>{topic}</span>)}</div>
          </div>
        </section>

        <section className="section contact-section" id="contact" data-section>
          <SectionHeading index="08" title="Start a conversation" note="OPEN CHANNELS" />
          <div className="contact-content reveal">
            <p className="eyebrow">HAVE AN IDEA?</p>
            <h2>Let’s build<br /><em>something meaningful.</em></h2>
            <p className="contact-copy">If you’re working on something thoughtful in software, AI or accessibility, I’d be glad to connect.</p>
            <a className="contact-link" href="https://www.linkedin.com/in/muhammed-humraz-283a5435b/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>Connect with me</b><i>↗</i></a>
            <a className="contact-link" href="https://github.com/mhd-humraz" target="_blank" rel="noreferrer"><span>GITHUB</span><b>Explore my repositories</b><i>↗</i></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">MH<span>.</span></a>
        <span className="footer-tagline mono">DREAM. BUILD. INNOVATE.</span>
        <span className="footer-copy mono">© {year} MUHAMMED HUMRAZ H.</span>
        <button className="back-top mono" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
      </footer>

      <button className="terminal-fab mono" onClick={() => setTerminalOpen(true)} aria-label="Open terminal">_</button>
      {selectedProject && <CaseStudy project={selectedProject} onClose={closeCaseStudy} />}
      {terminalOpen && (
        <div className="terminal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeTerminal();
        }}>
          <section className="terminal-window" role="dialog" aria-modal="true" aria-label="Portfolio command line">
            <header><span>HUMRAZ / PORTFOLIO CLI</span><button onClick={closeTerminal} aria-label="Close terminal">×</button></header>
            <div className="terminal-output" aria-live="polite">
              {terminalHistory.map((line, index) => <p key={`${index}-${line}`}>{line}</p>)}
              <p>Tip: commands are case-insensitive. Try <button onClick={() => setTerminalHistory((history) => [...history, 'humraz@portfolio:~$ projects', `featured: ${projects.map((project) => project.title).join(' · ')}`])}>projects</button>.</p>
            </div>
            <form onSubmit={runCommand}>
              <label htmlFor="terminal-command">humraz@portfolio:~$</label>
              <input ref={terminalInput} id="terminal-command" name="command" autoComplete="off" spellCheck="false" aria-label="Terminal command" />
              <button type="submit" className="sr-only">Run command</button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

function SectionHeading({ index, title, note }: { index: string; title: string; note: string }) {
  return (
    <div className="section-heading reveal">
      <span className="section-index mono">{index} / 08</span>
      <h2>{title}</h2>
      <span className="section-note mono">{note}</span>
    </div>
  );
}

function TimelineItem({ index, label, title, detail }: { index: string; label: string; title: string; detail: string }) {
  return (
    <article className="timeline-item reveal">
      <span className="timeline-index mono">{index}</span>
      <div><span className="eyebrow">{label}</span><h3>{title}</h3><p>{detail}</p></div>
      <span className="timeline-mark">↘</span>
    </article>
  );
}

export default App;
