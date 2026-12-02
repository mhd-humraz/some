import { useEffect, type ReactNode } from 'react';
import type { Project } from '../data';

export function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  return (
    <div className="case-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <article className="case-study" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <header className="case-header">
          <a className="wordmark" href="#top" onClick={onClose}>MH<span>.</span></a>
          <span className="mono case-kicker">PROJECT FILE / {project.id}</span>
          <button className="close-button" onClick={onClose} aria-label="Close case study">CLOSE <span>×</span></button>
        </header>
        <div className="case-hero">
          <p className="eyebrow">{project.category}</p>
          <h2 id="case-title">{project.fullTitle}</h2>
          <p>{project.overview}</p>
          <div className="case-links">
            <a href={project.github} target="_blank" rel="noreferrer">SOURCE REPOSITORY ↗</a>
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>}
          </div>
        </div>
        <div className="case-content">
          <CaseBlock number="01" title="PROJECT OVERVIEW">
            <p>{project.overview}</p>
            <dl className="case-facts">
              <div><dt>TYPE</dt><dd>{project.category.replaceAll('/', ' · ')}</dd></div>
              <div><dt>ROLE</dt><dd>Project development</dd></div>
              <div><dt>CONTEXT</dt><dd>Independent software project</dd></div>
            </dl>
          </CaseBlock>
          <CaseBlock number="02" title="THE PROBLEM"><p>{project.problem}</p></CaseBlock>
          <CaseBlock number="03" title="THE APPROACH"><p>{project.approach}</p></CaseBlock>
          <CaseBlock number="04" title="SYSTEM ARCHITECTURE">
            <div className="architecture" aria-label="System flow">
              {project.architecture.map((step, index) => (
                <div className="architecture-step" key={step}>
                  <span className="mono">0{index + 1}</span><strong>{step}</strong>
                  {index < project.architecture.length - 1 && <i aria-hidden="true">→</i>}
                </div>
              ))}
            </div>
            <p className="muted small">A high-level flow based on the published project documentation.</p>
          </CaseBlock>
          <CaseBlock number="05" title="IMPLEMENTATION"><ul>{project.implementation.map((item) => <li key={item}>{item}</li>)}</ul></CaseBlock>
          <CaseBlock number="06" title="TECH STACK">
            <div className="tag-list">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div>
          </CaseBlock>
          <CaseBlock number="07" title="ENGINEERING NOTES"><ul>{project.engineeringNotes.map((item) => <li key={item}>{item}</li>)}</ul></CaseBlock>
          <CaseBlock number="08" title="IMPLEMENTED / EVIDENCE">
            <ul>{project.delivered.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="boundary-note"><span className="mono">SCOPE & EVIDENCE</span><ul>{project.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </CaseBlock>
          <CaseBlock number="09" title="LEARNINGS & NEXT">
            <ul>{project.learnings.map((item) => <li key={item}>{item}</li>)}</ul>
          </CaseBlock>
          <CaseBlock number="10" title="PROJECT LINKS">
            <div className="case-links">
              <a href={project.github} target="_blank" rel="noreferrer">GITHUB ↗</a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>}
            </div>
          </CaseBlock>
        </div>
      </article>
    </div>
  );
}

function CaseBlock({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <section className="case-block">
      <div className="case-block-heading"><span className="mono">{number}</span><h3>{title}</h3></div>
      <div className="case-block-body">{children}</div>
    </section>
  );
}
