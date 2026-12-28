
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Heart,
  Sparkles,
  Flower2,
  Mail,
  Stars
} from 'lucide-react';
import './style.css';

function App() {
  const [opened, setOpened] = useState(false);
  const [forgiven, setForgiven] = useState(false);

  return (
    <main className="page-shell">

      <div className="floating-layer">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            className="float-heart"
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${i * -1.5}s`,
              fontSize: `${15 + (i % 4) * 7}px`
            }}
          >
            {['♡', '💗', '✧', '💕'][i % 4]}
          </span>
        ))}
      </div>

      <nav className="topbar">
        <div className="brand">
          <Heart fill="currentColor" size={17} />
          A Little Note
        </div>
        <span>Made with care ✿</span>
      </nav>

      <section className="hero">

        <div className="eyebrow">
          <Sparkles size={16} />
          A LITTLE SOMETHING FOR YOU
          <Sparkles size={16} />
        </div>

        <div className="hero-heart">
          <div className="heart-glow" />
          <div className="heart-shape">💗</div>
          <span className="orbit orbit-a">✦</span>
          <span className="orbit orbit-b">♡</span>
          <span className="orbit orbit-c">✧</span>
        </div>

        <p className="intro">
          Dear <span>Hifza Ranii</span>,
        </p>

        <h1>
          I am <em>so sorry.</em>
        </h1>

        <p className="subtitle">
          Some words come from the heart, and these are for you.
        </p>

        <div className="note-card">
          <div className="card-top">
            <span>JUST FOR YOU</span>
            <span className="tiny-flower">✿</span>
          </div>

          <p className="message">
            I know I may have hurt you, and that is the
            last thing I ever wanted. I’m truly sorry.
            You deserve kindness, respect, and happiness
            — always. I can’t change what happened, but
            I can be honest, learn from it, and try to
            make things better.
          </p>

          <div className="signature">
            With a sincere heart <span>♡</span>
          </div>
        </div>

        <button
          className="open-button"
          onClick={() => setOpened(!opened)}
        >
          <Mail size={18} />
          {opened ? 'Close my little note' : 'There’s one more thing…'}
          <span>✧</span>
        </button>

        {opened && (
          <div className="extra-note">
            <div className="extra-icon">🌷</div>
            <h2>You matter, Hifza.</h2>
            <p>
              I don’t expect everything to feel okay instantly.
              I just wanted you to know that my apology is
              genuine, and I’ll respect the time and space
              you need. 💞
            </p>
          </div>
        )}

        <div className="forgive-area">
          {forgiven ? (
            <div className="thank-you">
              <span>🥹💖</span>
              <strong>That means a lot.</strong>
              <small>Thank you for hearing me out.</small>
            </div>
          ) : (
            <>
              <p className="soft-question">
                Whenever you’re ready…
              </p>

              <button
                className="forgive-button"
                onClick={() => setForgiven(true)}
              >
                I hear you
                <Heart size={16} fill="currentColor" />
              </button>

              <span className="no-pressure">
                No pressure. Take all the time you need. 🌸
              </span>
            </>
          )}
        </div>

        <div className="bottom-sparkle">
          <Flower2 size={16} />
          <span>Sending you a little sunshine</span>
          <Stars size={16} />
        </div>

      </section>

      <footer>
        Crafted with a little love <span>♥</span>
      </footer>

    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
