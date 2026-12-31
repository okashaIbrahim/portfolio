import { PROFILE, ROLES, STATS } from '../data.js';
import { useCountUp, useInView, useTyping } from '../hooks.js';
import Socials from './Socials.jsx';
import photo from '../assets/photo.webp';

function Stat({ value, label, plain, start, delay }) {
  const count = useCountUp(value, start);
  return (
    <div className="stat" style={{ '--delay': `${delay}ms` }}>
      <b>{plain ? value : count}</b><span>{label}</span>
    </div>
  );
}

export default function Hero() {
  const typed = useTyping(ROLES);
  const [statsRef, statsSeen] = useInView();

  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="intro">
          <div className="hello enter" style={{ '--delay': '100ms' }}>Hi there! I'm</div>
          <h1 className="enter" style={{ '--delay': '200ms' }}>Okasha Ibrahim</h1>
          <h2 className="enter" style={{ '--delay': '300ms' }} aria-label="QA Engineer">
            <span aria-hidden="true">{typed}<i className="caret" /></span>
          </h2>
          <p className="enter" style={{ '--delay': '400ms' }}>I test web, mobile and AI products, and I back my findings with numbers. In 2026 I reported 673 defects across five projects, including two AI products where I built test sets with known answers.</p>
          <div className="btns enter" style={{ '--delay': '500ms' }}>
            {PROFILE.cv && <a className="btn fill" href={PROFILE.cv} download="Okasha_Ibrahim_CV.pdf">Download CV</a>}
            <button className="btn line" onClick={() => document.getElementById('projects').scrollIntoView()}>View projects</button>
            {PROFILE.whatsapp && <a className="btn line" href={`https://wa.me/${PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer">Let's talk</a>}
          </div>
          <div className="enter" style={{ '--delay': '600ms' }}><Socials /></div>
        </div>

        <div className="portrait">
          <div className="ring" />
          <div className="disc" />
          <div className="cut"><img src={photo} alt="Okasha Ibrahim" width="530" height="710" /></div>
        </div>
      </div>

      <div className={`wrap stats ${statsSeen ? 'in' : ''}`} ref={statsRef}>
        {STATS.map((s, i) => <Stat key={s.label} {...s} start={statsSeen} delay={i * 110} />)}
      </div>
    </header>
  );
}
