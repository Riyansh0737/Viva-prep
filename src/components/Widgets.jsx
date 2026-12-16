import { useEffect, useState } from 'react';
import { QUESTIONS, CONFIDENCE_LABELS } from '../data.js';


function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

export function Timer() {
  const [mins, setMins] = useState(5);
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecs((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running]);


  useEffect(() => {
    if (running && secs <= 0) {
      setRunning(false);
      setDone(true);
    }
  }, [secs, running]);

  function startOrPause() {
    if (running) {
      setRunning(false);
      return;
    }
    if (secs === 0) {
      setSecs((parseInt(mins) || 5) * 60);
      setDone(false);
    }
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    setSecs(0);
    setDone(false);
  }

  let text = formatTime(secs);
  if (done) {
    text = "TIME'S UP!";
  } else if (secs === 0) {
    text = '05:00';
  }

  
  const isRed = done || (secs > 0 && secs <= 10);

  return (
    <div className="widget-box">
      <p className="widget-title">⏱ Practice Timer</p>
      <div id="timer-display" style={{ color: isRed ? '#e24b4a' : '' }}>{text}</div>
      <div className="timer-controls">
        <input id="timer-input" type="number" min="1" max="60" value={mins} onChange={(e) => setMins(e.target.value)} />
        <span className="timer-label">mins</span>
        <button className="widget-btn primary" data-tip="Start or pause the timer" onClick={startOrPause}>
          {running ? 'PAUSE' : 'START'}
        </button>
        <button className="widget-btn" data-tip="Reset timer to start" onClick={reset}>RESET</button>
      </div>
    </div>
  );
}


export function Flashcards() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const total = QUESTIONS.length;

 
  function showQuestion(newIndex) {
    setVisible(false);
    setTimeout(() => {
      setIndex(newIndex);
      setVisible(true);
    }, 200);
  }

  function previous() {
    showQuestion((index - 1 + total) % total);
  }

  function next() {
    showQuestion((index + 1) % total);
  }

  function random() {
    showQuestion(Math.floor(Math.random() * total));
  }

  return (
    <div className="widget-box">
      <p className="widget-title">🃏 Question Flashcards</p>
      <div id="q-counter">{index + 1} / {total}</div>
      <p id="q-text" style={{ opacity: visible ? 1 : 0 }}>{QUESTIONS[index]}</p>
      <div className="card-controls">
        <button className="widget-btn" data-tip="Previous question" onClick={previous}>← PREV</button>
        <button className="widget-btn primary" data-tip="Next question" onClick={next}>NEXT →</button>
        <button className="widget-btn" data-tip="Random question" onClick={random}>🔀 RANDOM</button>
      </div>
    </div>
  );
}


export function ConfidenceSlider() {
  const [value, setValue] = useState(5);

  return (
    <div className="widget-box">
      <p className="widget-title">💪 Confidence Check</p>
      <div id="slider-value">{value} / 10</div>
      <p id="slider-label">{CONFIDENCE_LABELS[value]}</p>
      <input
        id="confidence-slider"
        type="range"
        min="1"
        max="10"
        value={value}
        data-tip="Rate your confidence"
        style={{ accentColor: 'hsl(' + value * 12 + ', 80%, 50%)' }}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    </div>
  );
}

export function Notes() {
 
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem('viva-notes') || '';
    } catch (error) {
      return '';
    }
  });
  const [saved, setSaved] = useState(false);

  function save() {
    try {
      localStorage.setItem('viva-notes', text);
    } catch (error) {
     
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="widget-box">
      <p className="widget-title">📝 Quick Notes</p>
      <textarea id="notes-box" placeholder="Jot down key points to remember..." value={text} onChange={(e) => setText(e.target.value)} />
      <div className="notes-footer">
        <span id="notes-count">{text.length} chars</span>
        <button className="widget-btn primary" data-tip="Saves to your browser — stays even after closing" onClick={save}>
          {saved ? 'SAVED ✓' : 'SAVE'}
        </button>
      </div>
    </div>
  );
}
