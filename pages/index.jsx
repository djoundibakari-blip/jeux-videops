'use strict';

import Head from 'next/head';
import {useEffect, useRef, useState} from 'react';

function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const stars = Array.from({length: 180}, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.3 + 0.2,
      vy: Math.random() * 0.18 + 0.04,
      a: Math.random() * 0.55 + 0.2,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.a})`;
        ctx.fill();
        s.y += s.vy;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
      }
      animId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none'}}
    />
  );
}

const GAMES = [
  {
    id: 'spaceinvaders',
    icon: '👾',
    title: 'Space Invaders',
    description: 'Défendez la Terre contre les envahisseurs extraterrestres. Détruisez les vagues d\'ennemis avant qu\'ils n\'atteignent le sol.',
    href: '/games/spaceinvaders/index.html',
    color: '#00ff87',
    available: true,
  },
  {
    id: 'spaceword',
    icon: '🔤',
    title: 'Space Word',
    description: 'Formez des mots dans l\'espace. Résolvez des énigmes lexicales tout en naviguant à travers les étoiles.',
    href: '/games/spaceword/index.html',
    color: '#60efff',
    available: true,
  },
  {
    id: 'coming',
    icon: '🚀',
    title: 'Bientôt...',
    description: 'Un nouveau jeu rétro est en développement. Restez à l\'écoute pour la prochaine aventure spatiale.',
    href: null,
    color: '#bf5af2',
    available: false,
  },
];

const STATS = [
  {value: '2', label: 'Jeux disponibles'},
  {value: '30+', label: 'Tests automatisés'},
  {value: '100%', label: 'CI/CD coverage'},
  {value: 'A+', label: 'Sécurité'},
];

const CSS = `
  :root {
    --bg: #06061a;
    --card-bg: rgba(10, 10, 35, 0.85);
    --neon-green: #00ff87;
    --neon-cyan: #60efff;
    --neon-purple: #bf5af2;
    --text: #e2e8f0;
    --muted: #64748b;
    --font-pixel: 'Press Start 2P', monospace;
    --font-body: 'Exo 2', sans-serif;
  }

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    min-height: 100vh;
    overflow-x: hidden;
  }

  body::after {
    content: '';
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.04) 2px,
      rgba(0,0,0,0.04) 4px
    );
    pointer-events: none;
    z-index: 998;
  }

  .root { position: relative; z-index: 1; }

  /* NAV */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.1rem 2.5rem;
    background: rgba(6, 6, 26, 0.75);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(255,255,255,0.05);
    z-index: 100;
  }

  .nav-logo {
    font-family: var(--font-pixel);
    font-size: 0.8rem;
    letter-spacing: 3px;
    color: var(--text);
  }

  .nav-logo-accent {
    color: var(--neon-green);
    text-shadow: 0 0 12px var(--neon-green);
  }

  .nav-links { display: flex; gap: 2.5rem; }

  .nav-link {
    font-family: var(--font-pixel);
    font-size: 0.55rem;
    letter-spacing: 2px;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s, text-shadow 0.2s;
  }

  .nav-link:hover {
    color: var(--neon-green);
    text-shadow: 0 0 10px var(--neon-green);
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 7rem 2rem 5rem;
  }

  .hero-eyebrow {
    font-family: var(--font-pixel);
    font-size: 0.55rem;
    letter-spacing: 5px;
    color: var(--neon-green);
    border: 1px solid rgba(0, 255, 135, 0.4);
    padding: 0.5rem 1.2rem;
    margin-bottom: 2.5rem;
    text-shadow: 0 0 12px var(--neon-green);
    box-shadow: 0 0 20px rgba(0,255,135,0.1), inset 0 0 20px rgba(0,255,135,0.04);
    animation: glow-pulse 3s ease-in-out infinite;
  }

  @keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 20px rgba(0,255,135,0.1), inset 0 0 20px rgba(0,255,135,0.04); }
    50% { box-shadow: 0 0 30px rgba(0,255,135,0.2), inset 0 0 30px rgba(0,255,135,0.08); }
  }

  .hero-title {
    font-family: var(--font-pixel);
    font-size: clamp(1.8rem, 5.5vw, 4rem);
    line-height: 1.7;
    margin-bottom: 1.5rem;
    color: var(--text);
  }

  .hero-title-accent {
    display: block;
    color: var(--neon-green);
    text-shadow: 0 0 25px var(--neon-green), 0 0 50px rgba(0,255,135,0.3);
  }

  .hero-sub {
    font-size: 1rem;
    font-weight: 300;
    color: var(--muted);
    max-width: 480px;
    line-height: 1.9;
    margin-bottom: 3rem;
    letter-spacing: 0.3px;
  }

  .hero-cta {
    font-family: var(--font-pixel);
    font-size: 0.65rem;
    letter-spacing: 2px;
    color: var(--bg);
    background: var(--neon-green);
    padding: 1rem 2.2rem;
    text-decoration: none;
    border-radius: 2px;
    box-shadow: 0 0 25px rgba(0,255,135,0.45);
    transition: box-shadow 0.25s, transform 0.25s;
    display: inline-block;
  }

  .hero-cta:hover {
    box-shadow: 0 0 45px rgba(0,255,135,0.7);
    transform: translateY(-3px);
  }

  .hero-scroll {
    position: absolute;
    bottom: 2.5rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: var(--muted);
    font-size: 0.75rem;
    animation: bounce 2.5s ease-in-out infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(6px); }
  }

  /* SECTIONS */
  .section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 6rem 2rem;
  }

  .section-label {
    font-family: var(--font-pixel);
    font-size: 0.6rem;
    letter-spacing: 4px;
    color: var(--neon-cyan);
    text-shadow: 0 0 10px var(--neon-cyan);
    margin-bottom: 0.75rem;
  }

  .section-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 3rem;
    letter-spacing: -0.5px;
  }

  /* GAMES GRID */
  .games-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 1.5rem;
  }

  .game-card {
    background: var(--card-bg);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 10px;
    padding: 2.2rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .game-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--card-color);
    box-shadow: 0 0 18px var(--card-color);
    opacity: 0.8;
  }

  .game-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at top, rgba(0,255,135,0.03) 0%, transparent 60%);
    pointer-events: none;
  }

  .game-card:hover {
    transform: translateY(-7px);
    border-color: rgba(255,255,255,0.12);
    box-shadow: 0 24px 64px rgba(0,0,0,0.55);
  }

  .game-card--locked { opacity: 0.55; }

  .game-card-icon {
    font-size: 2.8rem;
    margin-bottom: 1.5rem;
    display: block;
    filter: drop-shadow(0 0 8px rgba(255,255,255,0.2));
  }

  .game-card-title {
    font-family: var(--font-pixel);
    font-size: 0.8rem;
    color: var(--card-color);
    text-shadow: 0 0 12px var(--card-color);
    margin-bottom: 1rem;
    line-height: 1.9;
  }

  .game-card-desc {
    font-size: 0.88rem;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.85;
    margin-bottom: 2rem;
  }

  .game-card-btn {
    font-family: var(--font-pixel);
    font-size: 0.58rem;
    letter-spacing: 2px;
    color: var(--card-color);
    background: transparent;
    border: 1px solid var(--card-color);
    padding: 0.75rem 1.5rem;
    border-radius: 2px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  }

  .game-card-btn:hover {
    background: var(--card-color);
    color: var(--bg);
    box-shadow: 0 0 22px var(--card-color);
  }

  .game-card-btn--locked {
    border-color: var(--muted);
    color: var(--muted);
    cursor: not-allowed;
    pointer-events: none;
  }

  /* STATS */
  .stats-section {
    border-top: 1px solid rgba(255,255,255,0.04);
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .stat-card {
    background: var(--card-bg);
    border: 1px solid rgba(255,255,255,0.05);
    border-radius: 8px;
    padding: 1.75rem 1.5rem;
    text-align: center;
    backdrop-filter: blur(10px);
    transition: border-color 0.3s;
  }

  .stat-card:hover { border-color: rgba(96,239,255,0.2); }

  .stat-value {
    font-family: var(--font-pixel);
    font-size: 1.6rem;
    color: var(--neon-cyan);
    text-shadow: 0 0 18px var(--neon-cyan);
    margin-bottom: 0.75rem;
    display: block;
  }

  .stat-label {
    font-size: 0.75rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 1.5px;
  }

  .build-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(0,255,135,0.05);
    border: 1px solid rgba(0,255,135,0.15);
    border-radius: 6px;
    padding: 0.7rem 1.2rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .build-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--neon-green);
    box-shadow: 0 0 8px var(--neon-green);
    flex-shrink: 0;
    animation: dot-pulse 2s ease-in-out infinite;
  }

  @keyframes dot-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }

  /* FOOTER */
  .footer {
    text-align: center;
    padding: 2.5rem 2rem;
    border-top: 1px solid rgba(255,255,255,0.04);
  }

  .footer-links {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-bottom: 1rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .footer-sep { opacity: 0.3; }

  .footer-copy {
    font-family: var(--font-pixel);
    font-size: 0.48rem;
    letter-spacing: 2px;
    color: rgba(100,116,139,0.4);
  }

  /* RESPONSIVE */
  @media (max-width: 640px) {
    .nav { padding: 1rem 1.25rem; }
    .nav-links { gap: 1.5rem; }
    .hero-title { font-size: 1.5rem; }
    .games-grid { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .section { padding: 4rem 1.25rem; }
  }
`;

export default function Home() {
  const [buildDate, setBuildDate] = useState('');

  useEffect(() => {
    setBuildDate(new Date().toLocaleString('fr-FR'));
  }, []);

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Collection de jeux vidéo rétro avec pipeline CI/CD automatisé" />
        <meta name="theme-color" content="#06061a" />
        <title>VideoPS — Jeux Rétro</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Exo+2:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <style>{CSS}</style>

      <div className="root">
        <Starfield />

        <nav className="nav">
          <span className="nav-logo">
            VIDEO<span className="nav-logo-accent">PS</span>
          </span>
          <div className="nav-links">
            <a href="#jeux" className="nav-link">JEUX</a>
            <a href="#stats" className="nav-link">STATS</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-eyebrow">ARCADE COLLECTION</div>
          <h1 className="hero-title">
            JEUX
            <span className="hero-title-accent">RÉTRO</span>
          </h1>
          <p className="hero-sub">
            Des classiques de l&apos;arcade déployés avec une pipeline
            CI/CD entièrement automatisée.
          </p>
          <a href="#jeux" className="hero-cta">DÉCOUVRIR LES JEUX</a>
          <div className="hero-scroll" aria-hidden="true">
            <span>↓</span>
          </div>
        </header>

        <main>
          <section id="jeux" className="section">
            <p className="section-label">// CATALOGUE</p>
            <h2 className="section-title">Nos jeux</h2>
            <div className="games-grid">
              {GAMES.map((game) => (
                <article
                  key={game.id}
                  className={`game-card${game.available ? '' : ' game-card--locked'}`}
                  style={{'--card-color': game.color}}
                >
                  <span className="game-card-icon">{game.icon}</span>
                  <h3 className="game-card-title">{game.title}</h3>
                  <p className="game-card-desc">{game.description}</p>
                  {game.available ? (
                    <a href={game.href} className="game-card-btn">
                      ▶ JOUER
                    </a>
                  ) : (
                    <button
                      className="game-card-btn game-card-btn--locked"
                      disabled
                    >
                      ⏳ EN DEV
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="stats" className="section stats-section">
            <p className="section-label">// MÉTRIQUES</p>
            <h2 className="section-title">Statistiques</h2>
            <div className="stats-grid">
              {STATS.map((s) => (
                <div key={s.label} className="stat-card">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
            {buildDate && (
              <div className="build-badge">
                <span className="build-dot" />
                Dernière build : <strong>{buildDate}</strong>
              </div>
            )}
          </section>
        </main>

        <footer className="footer">
          <div className="footer-links">
            <span>GitHub Actions</span>
            <span className="footer-sep">|</span>
            <span>GitHub Pages</span>
            <span className="footer-sep">|</span>
            <span>Vercel</span>
          </div>
          <p className="footer-copy">© 2024 VIDEOPS</p>
        </footer>
      </div>
    </>
  );
}
