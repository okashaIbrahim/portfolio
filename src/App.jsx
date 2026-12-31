import { useEffect, useState } from 'react';
import { CERTS, JOBS, SERVICES, SKILLS } from './data.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Reveal from './components/Reveal.jsx';

function Loader() {
  const [state, setState] = useState('on');
  useEffect(() => {
    const fade = setTimeout(() => setState('out'), 650);
    const remove = setTimeout(() => setState('gone'), 1000);
    return () => { clearTimeout(fade); clearTimeout(remove); };
  }, []);
  if (state === 'gone') return null;
  return <div className={`loader ${state}`} aria-hidden="true"><i /><span>Loading</span></div>;
}

function Section({ id, title, badge, children }) {
  return (
    <section className="s" id={id}>
      <div className="wrap">
        <Reveal className="sh"><h2>{title}</h2>{badge && <span className="badge">{badge}</span>}</Reveal>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Loader />
      <Nav />
      <Hero />
      <main>
        <Section id="about" title="About">
          <Reveal as="p" className="lede">I work as a QA engineer in Agile teams. My strongest habit is measuring things: how many defects I find, how serious they are, how many are verified after the fix. For AI features I build test sets where the right answer is known in advance, so accuracy is measured and not guessed. I also mentor two junior testers.</Reveal>
          <div className="cols">
            <Reveal>
              <h3>What I test</h3>
              <ul>
                <li>Web and mobile applications, manual and exploratory testing</li>
                <li>APIs with Postman and Swagger</li>
                <li>AI and LLM quality: answer accuracy, behavior across sessions, token consumption</li>
                <li>Fix verification and follow-up with developers and clients</li>
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <h3>Where I am growing</h3>
              <ul>
                <li>Test automation with Playwright, after Selenium in personal projects</li>
                <li>Load testing with JMeter, shown in the practice project below</li>
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section id="experience" title="Experience" badge={`${JOBS.length} roles`}>
          <div className="tl">
            {JOBS.map((job) => (
              <Reveal as="article" className={`job ${job.now ? 'now' : ''}`} key={job.company}>
                <div className="top">
                  <div><h3>{job.company}</h3><div className="role">{job.role}</div></div>
                  <div className="when">{job.when}</div>
                </div>
                <ul>{job.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <Projects />

        <Section id="certs" title="Certifications and courses">
          <div className="gridc">
            {CERTS.map((c, i) => (
              <Reveal className="mini-card" key={c.title} delay={i * 100}>
                <h3>{c.title}</h3><div className="when">{c.when}</div><p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {SKILLS.map((s, i) => (
              <Reveal className="sk" key={s.name} delay={(i % 5) * 70}>{s.name}<i className={`d-${s.level}`} /></Reveal>
            ))}
          </div>
          <div className="key">
            <span><i className="d-work" />used at work</span>
            <span><i className="d-prac" />practice projects</span>
            <span><i className="d-learn" />learning now</span>
          </div>
        </Section>

        <Section id="services" title="Services">
          <div className="gridc">
            {SERVICES.map(([title, text], i) => (
              <Reveal className="mini-card" key={title} delay={(i % 3) * 100}><h3>{title}</h3><p>{text}</p></Reveal>
            ))}
          </div>
        </Section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <p>Figures come from Azure DevOps and Jira exports for 2026. Project names are generalized.</p>
          <p>Verified after fix means a defect I reported that reached "Verified" or "Fixed and verified". Rejected means the team closed it as not a defect.</p>
        </div>
      </footer>
    </>
  );
}
