import { useEffect, useRef, useState } from 'react';
import LoginPage from './components/LoginPage.jsx';
import Section from './components/Section.jsx';
import { ProgressBar, NavDots, ThemeButton, UserBadge, Tooltip } from './components/Layout.jsx';
import { Timer, Flashcards, ConfidenceSlider, Notes } from './components/Widgets.jsx';
import { SECTIONS, LIGHT_SECTIONS, AI_LINKS } from './data.js';


const TOTAL = SECTIONS.length + 2;

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [current, setCurrent] = useState(0);
  const [percent, setPercent] = useState(0);
  const boxRef = useRef(null);

  const isLight = LIGHT_SECTIONS[current];

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  function scrollToSection(i) {
    const sections = boxRef.current.querySelectorAll('.section');
    if (sections[i]) {
      sections[i].scrollIntoView({ behavior: 'smooth' });
    }
  }

 
  function onScroll() {
    const box = boxRef.current;
    const maxScroll = box.scrollHeight - box.clientHeight;
    setPercent((box.scrollTop / maxScroll) * 100);

    const sections = box.querySelectorAll('.section');
    let index = 0;
    for (let i = 0; i < sections.length; i++) {
      if (box.scrollTop >= sections[i].offsetTop - box.clientHeight / 2) {
        index = i;
      }
    }
    setCurrent(index);
  }

 
  useEffect(() => {
    if (user === null) return;

    function onKey(e) {
      if ((e.key === 'ArrowDown' || e.key === 'PageDown') && current < TOTAL - 1) {
        scrollToSection(current + 1);
      }
      if ((e.key === 'ArrowUp' || e.key === 'PageUp') && current > 0) {
        scrollToSection(current - 1);
      }
    }

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [user, current]);

  return (
    <>
      <Tooltip />
      <LoginPage hidden={user !== null} onLogin={setUser} />

      <ProgressBar percent={percent} isLight={isLight} />
      {user && <ThemeButton darkMode={darkMode} isLight={isLight} onToggle={() => setDarkMode(!darkMode)} />}
      <NavDots count={TOTAL} current={current} isLight={isLight} onSelect={scrollToSection} />
      {user && <UserBadge email={user} isLight={isLight} onLogout={() => setUser(null)} />}

      <div id="scroll-container" ref={boxRef} onScroll={onScroll}>
        {/* sections 1 to 4 */}
        {SECTIONS.map((s) => (
          <Section
            key={s.cls}
            cls={s.cls}
            tag={s.tag}
            heading={s.heading}
            intro={s.intro}
            groups={s.groups}
            footer={s.footer}
            first={s.first}
            bottomIntro={s.bottomIntro}
          />
        ))}

        {/* section 5 */}
        <Section
          cls="s5"
          tag="05 — Practice with AI"
          heading={'Go\nDeeper\nNow'}
          intro="Use the buttons to open Claude — give it your topic and it generates real viva questions or simulates a tough examiner."
          bottomIntro={true}
        >
          <div className="btn-row">
            {AI_LINKS.map((link) => (
              <a key={link.label} className="action-btn" data-tip={link.tip} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </Section>

        {/* section 6 */}
        <Section cls="s6" tag="06 — Your tools" heading={'Prep\nKit'}>
          <div className="widget-grid">
            <Timer />
            <Flashcards />
            <ConfidenceSlider />
            <Notes />
          </div>
        </Section>
      </div>
    </>
  );
}

export default App;
