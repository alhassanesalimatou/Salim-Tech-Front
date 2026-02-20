import { useState, useEffect, useRef } from "react";

const SERVICES = [
  {
    num: "01", title: "Sites Web",
    sub: "Vitrine · E-commerce · Blog",
    desc: "Des sites qui capturent l'attention, racontent votre histoire et transforment vos visiteurs en clients.",
    tech: ["React", "Next.js", "WordPress", "SEO"],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="3" y="8" width="42" height="32" rx="3"/>
        <path d="M3 16h42M11 12h.01M15 12h.01M19 12h.01"/>
        <path d="M12 26h8M12 31h14M28 23h8v12h-8z"/>
      </svg>
    ),
  },
  {
    num: "02", title: "Applications Mobiles",
    sub: "iOS · Android · Cross-Platform",
    desc: "Des apps natives fluides et intuitives qui offrent une expérience utilisateur sans friction.",
    tech: ["React Native", "Flutter", "Expo"],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="14" y="3" width="20" height="42" rx="4"/>
        <path d="M14 10h20M14 38h20M22 42h4"/>
        <path d="M20 22l4 4-4 4M28 22l-4 4 4 4"/>
      </svg>
    ),
  },
  {
    num: "03", title: "Applications Web",
    sub: "Plateformes · Dashboards · SaaS",
    desc: "Des outils métier puissants, des tableaux de bord analytiques et des plateformes sur mesure.",
    tech: ["React", "Django", "PostgreSQL", "REST API"],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="3" y="6" width="42" height="36" rx="3"/>
        <path d="M3 18h42M12 12h8M33 12h6"/>
        <rect x="8" y="24" width="14" height="12" rx="2"/>
        <path d="M28 27h12M28 31h8M28 35h10"/>
      </svg>
    ),
  },
  {
    num: "04", title: "Maintenance & Support",
    sub: "Tickets · Mises à jour · Hosting",
    desc: "Votre solution évolue avec votre business. Nous la gardons rapide, sécurisée et à jour.",
    tech: ["Monitoring", "CI/CD", "Cloud", "Support 24/7"],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M24 4l18 10v20L24 44 6 34V14L24 4z"/>
        <circle cx="24" cy="24" r="8"/>
        <path d="M24 16v4M24 28v4M16 24h4M28 24h4"/>
      </svg>
    ),
  },
];

const PROJECTS = [
  { name: "École Numérique", cat: "Application Web", year: "2024", desc: "Plateforme de gestion scolaire complète" },
  { name: "MediTrack", cat: "App Mobile", year: "2024", desc: "Suivi médical et ordonnances digitales" },
  { name: "LegalDocs Pro", cat: "Site Web", year: "2024", desc: "Cabinet d'avocats & gestion documentaire" },
  { name: "PayFlow", cat: "Application Web", year: "2023", desc: "Solution de paiement et facturation" },
  { name: "AgriSmart", cat: "App Mobile", year: "2023", desc: "Agriculture connectée et monitoring" },
  { name: "HealthCore", cat: "Application Web", year: "2023", desc: "Gestion hospitalière et dossiers patients" },
];

const PROCESS = [
  { n: "01", title: "Découverte", desc: "Analyse de vos besoins, objectifs et contraintes. Nous définissons ensemble la solution idéale avant d'écrire la première ligne de code." },
  { n: "02", title: "Conception", desc: "Maquettes interactives, architecture technique et choix technologiques. Vous validez chaque étape." },
  { n: "03", title: "Développement", desc: "Livraisons itératives avec suivi en temps réel. Vous voyez votre projet prendre vie, semaine après semaine." },
  { n: "04", title: "Lancement", desc: "Déploiement soigné, tests qualité complets et formation de vos équipes pour une prise en main immédiate." },
  { n: "05", title: "Support", desc: "Maintenance continue, mises à jour et évolutions. Votre solution grandit avec votre activité." },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".sr, .sr-l, .sr-r").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}

export default function LandingPage() {
  const [mouse, setMouse] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [scrolled, setScrolled] = useState(false);
  const ringRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef();

  useScrollReveal();

  useEffect(() => {
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll);

    const tick = () => {
      ringRef.current.x += (mouse.x - ringRef.current.x) * 0.1;
      ringRef.current.y += (mouse.y - ringRef.current.y) * 0.1;
      setRing({ ...ringRef.current });
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [mouse]);

  return (
    <div style={{ background: "#FFFFFF", color: "#0A0F1E", fontFamily: "sans-serif", overflowX: "hidden", cursor: "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,700&family=DM+Mono:wght@300;400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; cursor: none !important; }
        html { scroll-behavior: smooth; }

        :root {
          --blue: #1A4FFF;
          --blue-deep: #0A2ECC;
          --blue-soft: #E8EEFF;
          --blue-pale: #F0F4FF;
          --ink: #0A0F1E;
          --ink-mid: #3D4560;
          --ink-light: #7B82A0;
          --ink-muted: #B8BCCC;
          --white: #FFFFFF;
          --off-white: #F7F8FF;
          --border: #E4E7F2;
        }

        body::before {
          content: ''; position: fixed; inset: 0; z-index: 9900;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.02; pointer-events: none;
        }

        .cur-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--blue);
          position: fixed; z-index: 9999; pointer-events: none; transition: transform 0.1s;
        }
        .cur-ring {
          width: 38px; height: 38px; border-radius: 50%;
          border: 1.5px solid rgba(26,79,255,0.3);
          position: fixed; z-index: 9998; pointer-events: none;
          transition: width 0.3s, height 0.3s;
        }

        .sr   { opacity:0; transform:translateY(44px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
        .sr-l { opacity:0; transform:translateX(-44px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
        .sr-r { opacity:0; transform:translateX(44px);  transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
        .sr.visible, .sr-l.visible, .sr-r.visible { opacity:1; transform:translate(0); }

        /* ── NAV ─────────────────────────────────────── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          padding: 28px 72px;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.5s cubic-bezier(0.16,1,0.3,1);
        }
        nav.scrolled {
          padding: 16px 72px;
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(24px) saturate(160%);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 32px rgba(26,79,255,0.07);
        }
        .logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none; color: var(--ink);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800; font-size: 1.2rem; letter-spacing: -0.02em;
        }
        .logo-ic {
          width: 36px; height: 36px; border-radius: 10px; background: var(--blue);
          display: flex; align-items: center; justify-content: center;
          color: white; font-size: 0.75rem; font-weight: 900;
          box-shadow: 0 8px 20px rgba(26,79,255,0.38);
        }
        .logo span { color: var(--blue); }
        .nav-links { display: flex; gap: 36px; list-style: none; }
        .nav-links a {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--ink-light); text-decoration: none; transition: color 0.3s;
          position: relative;
        }
        .nav-links a::after {
          content: ''; position: absolute; bottom: -4px; left: 0;
          width: 0; height: 1.5px; background: var(--blue);
          transition: width 0.3s cubic-bezier(0.16,1,0.3,1);
        }
        .nav-links a:hover { color: var(--blue); }
        .nav-links a:hover::after { width: 100%; }
        .nav-btn {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700;
          font-size: 0.82rem; color: white; background: var(--blue);
          padding: 12px 28px; border-radius: 100px;
          text-decoration: none; border: 1.5px solid var(--blue);
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 8px 24px rgba(26,79,255,0.32); white-space: nowrap;
        }
        .nav-btn:hover { background: var(--blue-deep); box-shadow: 0 14px 36px rgba(26,79,255,0.48); transform: translateY(-1px); }

        /* ── HERO ─────────────────────────────────────── */
        .hero {
          min-height: 100vh; display: flex; flex-direction: column; justify-content: center;
          padding: 120px 72px 80px; position: relative; overflow: hidden; background: var(--white);
        }
        .hero-mesh {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background:
            radial-gradient(ellipse 70% 60% at 85% 20%, rgba(26,79,255,0.08) 0%, transparent 65%),
            radial-gradient(ellipse 50% 55% at 10% 80%, rgba(26,79,255,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 45% 40% at 55% 100%, rgba(168,185,255,0.1) 0%, transparent 60%);
        }
        .hero-dots {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background-image: radial-gradient(circle, rgba(26,79,255,0.13) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(ellipse 75% 75% at 85% 25%, black 0%, transparent 70%);
        }
        .hero-blob {
          position: absolute; right: -100px; top: 50%; transform: translateY(-50%);
          width: 680px; height: 680px; border-radius: 50%;
          background: radial-gradient(circle, rgba(26,79,255,0.07) 0%, rgba(168,185,255,0.05) 40%, transparent 70%);
          animation: blobPulse 8s ease-in-out infinite; pointer-events: none; z-index: 0;
        }
        @keyframes blobPulse { 0%,100%{transform:translateY(-50%) scale(1);} 50%{transform:translateY(-52%) scale(1.07);} }
        .hero-ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(26,79,255,0.09);
          pointer-events: none; z-index: 0;
          animation: floatRing 10s ease-in-out infinite;
        }
        @keyframes floatRing { 0%,100%{transform:translateY(0) rotate(0deg);} 50%{transform:translateY(-18px) rotate(4deg);} }
        .hero-content { position: relative; z-index: 2; }

        .hero-tag {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'DM Mono', monospace; font-size: 0.62rem;
          letter-spacing: 0.28em; text-transform: uppercase; color: var(--blue);
          background: var(--blue-soft); border: 1px solid rgba(26,79,255,0.18);
          padding: 8px 18px; border-radius: 100px; margin-bottom: 44px;
          opacity: 0; animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s forwards;
        }
        .tag-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--blue); animation: tagBlink 2s ease infinite; }
        @keyframes tagBlink { 0%,100%{opacity:1;} 50%{opacity:0.25;} }

        .hero-h1 {
          font-family: 'Fraunces', serif; font-weight: 900;
          font-size: clamp(4.5rem, 8.5vw, 10rem);
          line-height: 0.92; letter-spacing: -0.035em; color: var(--ink);
        }
        .h1-line { display: block; overflow: hidden; }
        .h1-inner { display: block; opacity: 0; transform: translateY(110%); }
        .h1-inner.a1 { animation: lineUp 1s cubic-bezier(0.16,1,0.3,1) 0.35s forwards; }
        .h1-inner.a2 { animation: lineUp 1s cubic-bezier(0.16,1,0.3,1) 0.52s forwards; }
        .h1-inner.a3 { animation: lineUp 1s cubic-bezier(0.16,1,0.3,1) 0.69s forwards; }
        @keyframes lineUp { to{opacity:1;transform:translateY(0);} }

        .t-blue { color: var(--blue); }
        .t-italic { font-style: italic; font-weight: 300; color: var(--ink-light); }

        .hero-bottom {
          display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 60px;
          margin-top: 64px; padding-top: 48px; border-top: 1px solid var(--border);
          opacity: 0; animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.88s forwards;
        }
        .hero-desc {
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.05rem;
          line-height: 1.8; color: var(--ink-mid); max-width: 440px;
        }
        .hero-desc strong { color: var(--ink); font-weight: 600; }
        .hero-right { display: flex; flex-direction: column; align-items: flex-end; gap: 28px; }
        .hero-ctas { display: flex; align-items: center; gap: 16px; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 0.9rem;
          color: white; background: var(--blue); padding: 17px 36px; border-radius: 100px;
          text-decoration: none; border: 1.5px solid var(--blue);
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 12px 30px rgba(26,79,255,0.32);
        }
        .btn-primary:hover { background: var(--blue-deep); box-shadow: 0 20px 48px rgba(26,79,255,0.45); transform: translateY(-2px); }
        .btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 0.9rem;
          color: var(--ink); text-decoration: none; border: 1.5px solid var(--border);
          padding: 17px 32px; border-radius: 100px; transition: all 0.3s;
        }
        .btn-secondary:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-pale); }
        .scroll-hint { display: flex; align-items: center; gap: 10px; font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-muted); }
        .scroll-line { width: 1px; height: 36px; background: var(--border); position: relative; overflow: hidden; }
        .scroll-line::after { content: ''; position: absolute; top: -100%; left: 0; width: 100%; height: 50%; background: var(--blue); animation: scrollDrop 2s ease infinite; }
        @keyframes scrollDrop { 0%{top:-100%} 100%{top:200%} }

        /* ── STATS ─────────────────────────────────────── */
        .stats-strip {
          display: grid; grid-template-columns: repeat(4,1fr);
          border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
          background: var(--off-white);
        }
        .stat-cell {
          padding: 44px 48px; border-right: 1px solid var(--border);
          position: relative; overflow: hidden; transition: background 0.4s;
        }
        .stat-cell:last-child { border-right: none; }
        .stat-cell::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
          background: var(--blue); transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .stat-cell:hover::after { transform: scaleX(1); }
        .stat-cell:hover { background: var(--blue-pale); }
        .stat-num {
          font-family: 'Fraunces', serif; font-weight: 900; font-size: 3.8rem;
          letter-spacing: -0.04em; line-height: 1; color: var(--blue);
        }
        .stat-num sup { font-size: 1.5rem; }
        .stat-lbl { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-light); margin-top: 8px; }

        /* ── SERVICES ─────────────────────────────────────── */
        .services-section { padding: 140px 72px 0; }
        .eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: 'DM Mono', monospace; font-size: 0.62rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--blue); margin-bottom: 20px; }
        .eyebrow::before { content: '—'; opacity: 0.45; }
        .section-h { font-family: 'Fraunces', serif; font-weight: 900; font-size: clamp(2.8rem, 5vw, 5rem); letter-spacing: -0.03em; line-height: 1; color: var(--ink); }
        .section-h .t-blue { color: var(--blue); }
        .section-h .t-italic { font-style: italic; font-weight: 300; color: var(--ink-light); }

        .svc-grid {
          display: grid; grid-template-columns: repeat(2,1fr);
          gap: 1px; background: var(--border); border: 1px solid var(--border); margin-top: 72px;
        }
        .svc-card {
          background: var(--white); padding: 52px 48px;
          position: relative; overflow: hidden;
          transition: all 0.55s cubic-bezier(0.16,1,0.3,1);
          display: flex; flex-direction: column; gap: 20px;
        }
        .svc-card::after {
          content: ''; position: absolute; inset: 0; background: var(--blue);
          transform: translateY(100%); transition: transform 0.55s cubic-bezier(0.16,1,0.3,1); z-index: 0;
        }
        .svc-card:hover::after { transform: translateY(0); }
        .svc-card > * { position: relative; z-index: 1; }
        .svc-top { display: flex; align-items: flex-start; justify-content: space-between; }
        .svc-badge {
          font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.2em;
          color: var(--blue); background: var(--blue-soft); padding: 5px 12px; border-radius: 100px;
          transition: background 0.3s, color 0.3s;
        }
        .svc-card:hover .svc-badge { background: rgba(255,255,255,0.15); color: white; }
        .svc-icon { width: 52px; height: 52px; flex-shrink: 0; color: var(--blue); transition: color 0.4s; }
        .svc-card:hover .svc-icon { color: white; }
        .svc-icon svg { width: 100%; height: 100%; }
        .svc-title { font-family: 'Fraunces', serif; font-weight: 700; font-size: 2rem; letter-spacing: -0.02em; color: var(--ink); transition: color 0.4s; }
        .svc-card:hover .svc-title { color: white; }
        .svc-sub { font-family: 'DM Mono', monospace; font-size: 0.65rem; letter-spacing: 0.12em; color: var(--ink-light); transition: color 0.4s; }
        .svc-card:hover .svc-sub { color: rgba(255,255,255,0.5); }
        .svc-desc { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.92rem; line-height: 1.75; color: var(--ink-mid); transition: color 0.4s; }
        .svc-card:hover .svc-desc { color: rgba(255,255,255,0.72); }
        .svc-footer {
          display: flex; align-items: center; justify-content: space-between; margin-top: auto;
          padding-top: 20px; border-top: 1px solid var(--border); transition: border-color 0.4s;
        }
        .svc-card:hover .svc-footer { border-color: rgba(255,255,255,0.15); }
        .svc-tags { display: flex; gap: 8px; flex-wrap: wrap; }
        .svc-tag {
          font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.1em;
          padding: 4px 12px; border-radius: 100px; border: 1px solid var(--border); color: var(--ink-light);
          transition: all 0.4s;
        }
        .svc-card:hover .svc-tag { border-color: rgba(255,255,255,0.2); color: rgba(255,255,255,0.52); }
        .svc-arr {
          width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center; color: var(--ink-light);
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1); flex-shrink: 0;
        }
        .svc-card:hover .svc-arr { background: white; border-color: white; color: var(--blue); transform: rotate(45deg) scale(1.1); }

        /* ── PROJECTS ─────────────────────────────────────── */
        .projects-section {
          padding: 140px 72px; background: var(--ink); position: relative; overflow: hidden;
        }
        .projects-section::before {
          content: ''; position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 55% 50% at 80% 15%, rgba(26,79,255,0.2) 0%, transparent 65%),
            radial-gradient(ellipse 40% 45% at 5% 85%, rgba(26,79,255,0.1) 0%, transparent 60%);
          pointer-events: none;
        }
        .projects-section .eyebrow { color: rgba(168,185,255,0.6); }
        .projects-section .section-h { color: white; }
        .proj-list { margin-top: 72px; }
        .proj-row {
          display: grid; grid-template-columns: 52px 1fr 190px 110px 44px;
          align-items: center; gap: 28px; padding: 28px 0;
          border-top: 1px solid rgba(255,255,255,0.06);
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
          position: relative;
        }
        .proj-row:last-child { border-bottom: 1px solid rgba(255,255,255,0.06); }
        .proj-row::before {
          content: ''; position: absolute; left: -72px; right: -72px; top: 0; bottom: 0;
          background: rgba(26,79,255,0.06); opacity: 0; transition: opacity 0.4s;
        }
        .proj-row:hover::before { opacity: 1; }
        .proj-row:hover { padding-left: 10px; }
        .proj-idx { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.2em; color: rgba(255,255,255,0.18); position: relative; z-index: 1; }
        .proj-name { font-family: 'Fraunces', serif; font-weight: 700; font-size: 1.7rem; letter-spacing: -0.02em; color: white; transition: color 0.3s; position: relative; z-index: 1; }
        .proj-desc { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.78rem; color: rgba(255,255,255,0.28); margin-top: 3px; position: relative; z-index: 1; }
        .proj-row:hover .proj-name { color: #7AA0FF; }
        .proj-cat {
          font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(168,185,255,0.6); background: rgba(26,79,255,0.12);
          border: 1px solid rgba(26,79,255,0.2); padding: 6px 14px; border-radius: 100px;
          text-align: center; position: relative; z-index: 1; white-space: nowrap;
        }
        .proj-year { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.18em; color: rgba(255,255,255,0.2); position: relative; z-index: 1; }
        .proj-arr {
          width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.2);
          transition: all 0.4s; position: relative; z-index: 1; flex-shrink: 0;
        }
        .proj-row:hover .proj-arr { background: var(--blue); border-color: var(--blue); color: white; transform: rotate(-45deg); }

        /* ── PROCESS ─────────────────────────────────────── */
        .process-section { padding: 140px 72px; background: var(--off-white); }
        .proc-list { margin-top: 72px; }
        .proc-row {
          display: grid; grid-template-columns: 100px 260px 1fr; gap: 60px; align-items: start;
          padding: 52px 0; border-top: 1px solid var(--border);
        }
        .proc-row:last-child { border-bottom: 1px solid var(--border); }
        .proc-num {
          font-family: 'Fraunces', serif; font-weight: 900; font-size: 4.5rem;
          letter-spacing: -0.05em; line-height: 1; color: rgba(26,79,255,0.1); transition: color 0.4s;
        }
        .proc-row:hover .proc-num { color: rgba(26,79,255,0.22); }
        .proc-label {
          font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--blue); margin-bottom: 10px;
          display: flex; align-items: center; gap: 8px;
        }
        .proc-label::before { content: ''; width: 20px; height: 1px; background: var(--blue); }
        .proc-title { font-family: 'Fraunces', serif; font-weight: 700; font-size: 2rem; letter-spacing: -0.02em; color: var(--ink); }
        .proc-desc { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.95rem; line-height: 1.8; color: var(--ink-mid); padding-top: 8px; }

        /* ── PLATFORM ─────────────────────────────────────── */
        .platform-section { padding: 140px 72px; background: var(--white); }
        .platform-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: 100px; align-items: center; margin-top: 80px; }

        .mockup {
          background: var(--ink); border-radius: 24px; overflow: hidden;
          box-shadow: 0 80px 120px rgba(10,15,30,0.16), 0 0 0 1px rgba(255,255,255,0.04);
          position: relative;
        }
        .mockup::before {
          content: ''; position: absolute; top: -60px; left: -40px;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(26,79,255,0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .mk-bar {
          display: flex; align-items: center; gap: 8px; padding: 14px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.02);
        }
        .mk-dot { width: 10px; height: 10px; border-radius: 50%; }
        .mk-ttl { font-family: 'DM Mono', monospace; font-size: 0.58rem; letter-spacing: 0.15em; color: rgba(255,255,255,0.2); margin-left: auto; }
        .mk-body { padding: 20px; display: flex; flex-direction: column; gap: 10px; }
        .mk-kpis { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
        .mk-kpi { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 14px; }
        .mk-kpi-l { font-family: 'DM Mono', monospace; font-size: 0.52rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(255,255,255,0.25); margin-bottom: 6px; }
        .mk-kpi-v { font-family: 'Fraunces', serif; font-weight: 900; font-size: 1.7rem; letter-spacing: -0.03em; }
        .mk-proj {
          background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px; padding: 14px 16px;
          display: flex; align-items: center; gap: 12px;
        }
        .mk-proj-ic { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.65rem; font-weight: 800; flex-shrink: 0; }
        .mk-proj-n { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 0.82rem; color: white; }
        .mk-proj-t { font-family: 'DM Mono', monospace; font-size: 0.52rem; letter-spacing: 0.1em; color: rgba(255,255,255,0.25); margin-top: 2px; }
        .mk-prog-track { flex: 1; height: 3px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; }
        .mk-prog-fill { height: 100%; border-radius: 2px; }
        .mk-pct { font-family: 'DM Mono', monospace; font-size: 0.55rem; color: rgba(255,255,255,0.3); width: 32px; text-align: right; }

        .feat-list { display: flex; flex-direction: column; gap: 4px; }
        .feat-item {
          display: flex; gap: 20px; align-items: flex-start;
          padding: 22px 20px; border-radius: 14px; transition: background 0.3s;
        }
        .feat-item:hover { background: var(--blue-pale); }
        .feat-ic { width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; background: var(--blue-soft); }
        .feat-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 0.95rem; color: var(--ink); margin-bottom: 4px; }
        .feat-desc { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.82rem; line-height: 1.6; color: var(--ink-light); }

        /* ── CTA ─────────────────────────────────────── */
        .cta-section {
          padding: 180px 72px; background: var(--blue);
          text-align: center; position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 70% at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 90% 80%, rgba(10,46,204,0.55) 0%, transparent 55%);
          pointer-events: none;
        }
        .cta-dots {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.09) 1px, transparent 1px);
          background-size: 36px 36px; pointer-events: none;
        }
        .cta-tag {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: 'DM Mono', monospace; font-size: 0.62rem;
          letter-spacing: 0.28em; text-transform: uppercase; color: rgba(255,255,255,0.6);
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
          padding: 8px 20px; border-radius: 100px; margin-bottom: 40px; position: relative; z-index: 1;
        }
        .cta-h {
          font-family: 'Fraunces', serif; font-weight: 900;
          font-size: clamp(3.5rem, 8vw, 9.5rem);
          letter-spacing: -0.04em; line-height: 0.92; color: white;
          position: relative; z-index: 1; margin-bottom: 40px;
        }
        .cta-h .t-italic { font-style: italic; font-weight: 300; opacity: 0.65; }
        .cta-p {
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1rem; line-height: 1.8;
          color: rgba(255,255,255,0.62); max-width: 420px; margin: 0 auto 56px;
          position: relative; z-index: 1;
        }
        .cta-btns { display: flex; justify-content: center; gap: 16px; position: relative; z-index: 1; }
        .btn-white {
          display: inline-flex; align-items: center; gap: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 0.9rem;
          color: var(--blue); background: white; padding: 18px 40px; border-radius: 100px;
          text-decoration: none; border: 1.5px solid white;
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
          box-shadow: 0 12px 32px rgba(0,0,0,0.15);
        }
        .btn-white:hover { background: transparent; color: white; box-shadow: none; transform: translateY(-2px); }
        .btn-white-out {
          display: inline-flex; align-items: center; gap: 12px;
          font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 0.9rem;
          color: rgba(255,255,255,0.72); text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.28); padding: 18px 36px; border-radius: 100px;
          transition: all 0.3s;
        }
        .btn-white-out:hover { border-color: white; color: white; background: rgba(255,255,255,0.08); }

        /* ── FOOTER ─────────────────────────────────────── */
        footer {
          background: var(--ink); border-top: 1px solid rgba(255,255,255,0.05);
          padding: 56px 72px;
          display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 40px;
        }
        .footer-logo { display: flex; align-items: center; gap: 10px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 1.1rem; color: white; letter-spacing: -0.02em; }
        .footer-ic { width: 30px; height: 30px; border-radius: 8px; background: var(--blue); display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 900; color: white; }
        .footer-logo span { color: #7AA0FF; }
        .footer-copy { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.12em; color: rgba(255,255,255,0.2); text-align: center; }
        .footer-links { display: flex; gap: 28px; justify-content: flex-end; list-style: none; }
        .footer-links a { font-family: 'DM Mono', monospace; font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.25); text-decoration: none; transition: color 0.3s; }
        .footer-links a:hover { color: #7AA0FF; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }

        @media (max-width: 900px) {
          nav, nav.scrolled { padding: 18px 24px; }
          .nav-links { display: none; }
          .hero, .services-section, .projects-section, .process-section, .platform-section, .cta-section { padding: 80px 24px; }
          .hero-h1 { font-size: clamp(3.5rem, 14vw, 5rem); }
          .hero-bottom { grid-template-columns: 1fr; }
          .hero-right { align-items: flex-start; }
          .stats-strip { grid-template-columns: repeat(2,1fr); }
          .svc-grid { grid-template-columns: 1fr; }
          .proj-row { grid-template-columns: 1fr auto; }
          .proj-desc, .proj-idx, .proj-year { display: none; }
          .proc-row { grid-template-columns: 1fr; gap: 12px; }
          .platform-grid { grid-template-columns: 1fr; }
          footer { grid-template-columns: 1fr; text-align: center; padding: 40px 24px; }
          .footer-links { justify-content: center; }
          .cta-btns { flex-direction: column; align-items: center; }
        }
      `}</style>

      {/* CURSOR */}
      <div className="cur-dot" style={{ transform: `translate(${mouse.x-3.5}px,${mouse.y-3.5}px)` }} />
      <div className="cur-ring"  style={{ transform: `translate(${ring.x-19}px,${ring.y-19}px)` }} />

      {/* ── NAV ── */}
      <nav className={scrolled ? "scrolled" : ""}>
        <a href="#" className="logo">
          <div className="logo-ic">ST</div>
          Salim<span>Tech</span>
        </a>
        <ul className="nav-links">
          {["Services","Projets","Process","Plateforme"].map(l=>(
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="nav-btn">
          Démarrer un projet
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
        </a>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-mesh"/><div className="hero-dots"/><div className="hero-blob"/>
        <div className="hero-ring" style={{ width:220,height:220,top:"14%",right:"14%",animationDelay:"0s" }}/>
        <div className="hero-ring" style={{ width:130,height:130,top:"58%",right:"7%", animationDelay:"3s"  }}/>
        <div className="hero-ring" style={{ width:80, height:80, top:"32%",right:"38%",animationDelay:"5s"  }}/>

        <div className="hero-content">
          <div className="hero-tag"><div className="tag-dot"/>Agence Numérique · Conakry, Guinée</div>
          <h1 className="hero-h1">
            <span className="h1-line"><span className="h1-inner a1">Nous</span></span>
            <span className="h1-line"><span className="h1-inner a2 t-blue">créons.</span></span>
            <span className="h1-line"><span className="h1-inner a3 t-italic">Nous innovons.</span></span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-desc">
              Salim-Tech conçoit des <strong>sites web</strong>, <strong>applications mobiles</strong> et
              <strong> plateformes digitales</strong> sur mesure — des solutions robustes qui propulsent votre business.
            </p>
            <div className="hero-right">
              <div className="hero-ctas">
                <a href="#contact" className="btn-primary">
                  Démarrer un projet
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                </a>
                <a href="#services" className="btn-secondary">Voir nos services</a>
              </div>
              <div className="scroll-hint"><div className="scroll-line"/>Défiler</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats-strip">
        {[
          {n:"30",s:"+",l:"Projets livrés"},
          {n:"4", s:"", l:"Services"},
          {n:"100",s:"%",l:"Sur mesure"},
          {n:"24",s:"/7",l:"Support disponible"},
        ].map((s,i)=>(
          <div className="stat-cell sr" key={s.l} style={{transitionDelay:`${i*0.1}s`}}>
            <div className="stat-num">{s.n}<sup>{s.s}</sup></div>
            <div className="stat-lbl">{s.l}</div>
          </div>
        ))}
      </div>

      {/* ── SERVICES ── */}
      <section className="services-section" id="services">
        <div className="eyebrow sr">Nos Services</div>
        <h2 className="section-h sr">Ce que nous<br/><span className="t-blue t-italic">construisons</span></h2>
        <div className="svc-grid">
          {SERVICES.map((s,i)=>(
            <div className="svc-card sr" key={s.num} style={{transitionDelay:`${i*0.12}s`}}>
              <div className="svc-top">
                <span className="svc-badge">{s.num}</span>
                <div className="svc-icon">{s.icon}</div>
              </div>
              <div className="svc-title">{s.title}</div>
              <div className="svc-sub">{s.sub}</div>
              <div className="svc-desc">{s.desc}</div>
              <div className="svc-footer">
                <div className="svc-tags">{s.tech.map(t=><span key={t} className="svc-tag">{t}</span>)}</div>
                <div className="svc-arr">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="projects-section" id="projets">
        <div className="eyebrow sr">Réalisations</div>
        <h2 className="section-h sr" style={{color:"white"}}>
          Projets<br/><span style={{fontFamily:"'Fraunces',serif",fontStyle:"italic",fontWeight:300,color:"rgba(255,255,255,0.3)"}}>récents</span>
        </h2>
        <div className="proj-list">
          {PROJECTS.map((p,i)=>(
            <div className="proj-row sr" key={p.name} style={{transitionDelay:`${i*0.08}s`}}>
              <span className="proj-idx">0{i+1}</span>
              <div>
                <div className="proj-name">{p.name}</div>
                <div className="proj-desc">{p.desc}</div>
              </div>
              <div className="proj-cat">{p.cat}</div>
              <div className="proj-year">{p.year}</div>
              <div className="proj-arr">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="process-section" id="process">
        <div className="eyebrow sr">Notre Processus</div>
        <h2 className="section-h sr">De l'idée<br/><span className="t-blue t-italic">au lancement</span></h2>
        <div className="proc-list">
          {PROCESS.map((p,i)=>(
            <div className="proc-row sr" key={p.n} style={{transitionDelay:`${i*0.1}s`}}>
              <div className="proc-num">{p.n}</div>
              <div>
                <div className="proc-label">Phase {p.n}</div>
                <div className="proc-title">{p.title}</div>
              </div>
              <div className="proc-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PLATFORM ── */}
      <section className="platform-section" id="plateforme">
        <div className="eyebrow sr">Outil Interne</div>
        <h2 className="section-h sr">Votre activité<br/><span className="t-blue t-italic">sous contrôle</span></h2>
        <div className="platform-grid">
          <div className="feat-list sr-l">
            {[
              {ic:"📊",title:"Suivi de projets en temps réel",   desc:"Avancement, livrables et jalons visibles par tous les acteurs concernés."},
              {ic:"💼",title:"Gestion agents & commissions",       desc:"Attribution clients, suivi des ventes et calcul automatique des commissions."},
              {ic:"🎫",title:"Système de tickets intégré",         desc:"Support client, demandes de mise à jour et historique complet par client."},
              {ic:"🔐",title:"Accès sécurisé par rôle (JWT)",      desc:"Admin, Agent, Client — chacun voit uniquement ce qui le concerne."},
            ].map((f,i)=>(
              <div className="feat-item" key={f.title} style={{transitionDelay:`${i*0.1}s`}}>
                <div className="feat-ic">{f.ic}</div>
                <div>
                  <div className="feat-title">{f.title}</div>
                  <div className="feat-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mockup sr-r">
            <div className="mk-bar">
              <div className="mk-dot" style={{background:"#FF5C5C"}}/>
              <div className="mk-dot" style={{background:"#FFD700"}}/>
              <div className="mk-dot" style={{background:"#00CC6A"}}/>
              <span className="mk-ttl">ST · Admin Dashboard</span>
            </div>
            <div className="mk-body">
              <div className="mk-kpis">
                {[{l:"Clients",v:"24",c:"#7AA0FF"},{l:"Projets",v:"7",c:"#00CC6A"},{l:"Agents",v:"5",c:"#FFB547"}].map(k=>(
                  <div className="mk-kpi" key={k.l}>
                    <div className="mk-kpi-l">{k.l}</div>
                    <div className="mk-kpi-v" style={{color:k.c}}>{k.v}</div>
                  </div>
                ))}
              </div>
              {[
                {name:"École Numérique",type:"App Web",pct:100,c:"#1A4FFF"},
                {name:"MediTrack",      type:"Mobile", pct:68, c:"#7AA0FF"},
                {name:"LegalDocs Pro",  type:"Site Web",pct:45,c:"#00CC6A"},
                {name:"PayFlow",        type:"App Web",pct:90, c:"#FFB547"},
              ].map(p=>(
                <div className="mk-proj" key={p.name}>
                  <div className="mk-proj-ic" style={{background:p.c+"22",color:p.c}}>{p.name[0]}</div>
                  <div style={{flex:1}}>
                    <div className="mk-proj-n">{p.name}</div>
                    <div className="mk-proj-t">{p.type}</div>
                  </div>
                  <div className="mk-prog-track" style={{width:80}}>
                    <div className="mk-prog-fill" style={{width:`${p.pct}%`,background:p.c}}/>
                  </div>
                  <div className="mk-pct">{p.pct}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="contact">
        <div className="cta-dots"/>
        <div className="cta-tag sr">✦ Prêt à démarrer ?</div>
        <h2 className="cta-h sr">Votre projet<br/><span className="t-italic">commence ici</span></h2>
        <p className="cta-p sr">Partagez votre idée. Nous la transformons en une solution numérique robuste, belle et performante.</p>
        <div className="cta-btns sr">
          <a href="mailto:contact@salimtech.com" className="btn-white">
            Nous écrire
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
          </a>
          <a href="tel:+224" className="btn-white-out">Appeler directement</a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-logo"><div className="footer-ic">ST</div>Salim<span>Tech</span></div>
        <div className="footer-copy">© 2025 Salim-Tech — Tous droits réservés</div>
        <ul className="footer-links">
          <li><a href="#">Mentions légales</a></li>
          <li><a href="#">Confidentialité</a></li>
          <li><a href="#">Documentation</a></li>
        </ul>
      </footer>
    </div>
  );
}