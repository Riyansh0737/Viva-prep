import { useEffect, useRef, useState } from 'react';
import SmokeCanvas from './SmokeCanvas.jsx';

// check if email looks like name@site.com
function isValidEmail(text) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(text);
}

function LoginPage({ hidden, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [emailShake, setEmailShake] = useState(false);
  const [passwordShake, setPasswordShake] = useState(false);

  const [loading, setLoading] = useState(false);
  const [placeholder, setPlaceholder] = useState('you@university.ac.uk');
  const emailBox = useRef(null);

  // clear the form when the login page comes back after logout
  useEffect(() => {
    if (!hidden) {
      setEmail('');
      setPassword('');
    }
  }, [hidden]);

  function submit() {
    const emailOk = isValidEmail(email.trim());
    const passwordOk = password.length >= 6;

    setEmailError(!emailOk);
    setPasswordError(!passwordOk);
    setEmailShake(!emailOk);
    setPasswordShake(!passwordOk);

    if (!emailOk || !passwordOk) {
      return;
    }

    // fake loading for 1.2 seconds then log in
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(email.trim());
    }, 1200);
  }

  function onEnter(e) {
    if (e.key === 'Enter') {
      submit();
    }
  }

  function onSignUpClick(e) {
    e.preventDefault();
    emailBox.current.focus();
    setPlaceholder('Pick an email to register');
  }

  return (
    <div id="login-page" className={hidden ? 'hidden' : ''}>
      <div className="login-left">
        <SmokeCanvas active={!hidden} />
        <p className="login-brand">Viva Prep</p>
        <h1 className="login-headline">
          <span>Your</span>
          <span className="accent">Viva.</span>
          <span>Your</span>
          <span>Terms.</span>
        </h1>
        <p className="login-tagline">Master the oral examination. Everything you need to walk in ready.</p>
      </div>

      <div className="login-right">
        <p className="login-form-title">Sign in to continue</p>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email address</label>
          <input
            ref={emailBox}
            id="email"
            type="email"
            autoComplete="email"
            className={emailShake ? 'form-input shake' : 'form-input'}
            placeholder={placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={onEnter}
            onAnimationEnd={() => setEmailShake(false)}
          />
          <p className={emailError ? 'form-error visible' : 'form-error'}>Please enter a valid email.</p>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <div className="input-wrap">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              className={passwordShake ? 'form-input shake' : 'form-input'}
              style={{ paddingRight: 56 }}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={onEnter}
              onAnimationEnd={() => setPasswordShake(false)}
            />
            <button className="toggle-pw" type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? 'hide' : 'show'}
            </button>
          </div>
          <p className={passwordError ? 'form-error visible' : 'form-error'}>Password must be at least 6 characters.</p>
        </div>

        <button className={loading ? 'login-btn loading' : 'login-btn'} type="button" onClick={submit}>
          <span className="btn-text">Enter →</span>
          <span className="spinner"><span className="spinner-ring" /></span>
        </button>

        <div className="login-divider"><span>or</span></div>
        <p className="signup-link">
          Don't have an account?{' '}
          <a href="#" onClick={onSignUpClick}>Sign up free</a>
        </p>
        <div className="demo-hint"><strong>Demo:</strong> any email + password (6+ chars) works.</div>
      </div>
    </div>
  );
}

export default LoginPage;
