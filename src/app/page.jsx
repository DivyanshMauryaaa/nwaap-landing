"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function NwaapLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const [exampleIndex, setExampleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRefs = useRef({});

  const examples = [
    { audience: "School kids", audienceIcon: "🧒", trend: "Stranger Things S5", trendIcon: "📺" },
    { audience: "Developers", audienceIcon: "💻", trend: "Cursor AI launch", trendIcon: "⚡" },
    { audience: "Designers", audienceIcon: "🎨", trend: "Figma Config 2025", trendIcon: "✦" },
    { audience: "Gamers", audienceIcon: "🎮", trend: "Elden Ring DLC drop", trendIcon: "🔥" },
    { audience: "Gen Z", audienceIcon: "✌️", trend: "Brat summer", trendIcon: "💚" },
  ];

  const mockConfigs = [
    {
      panelBg: "linear-gradient(145deg,#1a0000 0%,#3d0000 60%,#150000 100%)",
      navLogoColor: "#ff4444", navLinkColor: "rgba(255,80,80,0.4)",
      hl: ["Enter the", "Upside Down"], hlColor: "#ff5555",
      hlFont: "'Cormorant Garamond',serif", hlStyle: "italic", hlWeight: 300,
      sub: "Something strange is waiting.", subColor: "rgba(255,100,100,0.42)",
      btnBg: "#8b0000", btnColor: "#ffaaaa", btnBorder: "#8b0000", btnLabel: "Explore →",
      spotBg: "rgba(180,0,0,0.18)", spotBorder: "rgba(255,40,40,0.22)",
      spotTag: "✦  Spotlit Feature", spotTitle: "Mystery Mode", spotSub: "Flickering since launch",
      dots: [{ t: "12%", l: "8%", s: 7, c: "#ff0000", o: 0.5 }, { t: "68%", l: "82%", s: 5, c: "#cc0000", o: 0.35 }, { t: "42%", l: "88%", s: 9, c: "#ff2222", o: 0.25 }, { t: "80%", l: "22%", s: 4, c: "#ff4444", o: 0.45 }, { t: "28%", l: "72%", s: 6, c: "#990000", o: 0.3 }],
      rightLines: ["Updated to", "deep crimson,", "flickering lights,", "Upside Down."],
    },
    {
      panelBg: "#0d1117",
      navLogoColor: "#00ff41", navLinkColor: "rgba(0,255,65,0.3)",
      hl: ["> Build with", "AI._"], hlColor: "#00ff41",
      hlFont: "'SF Mono','Fira Code',monospace", hlStyle: "normal", hlWeight: 500,
      sub: "// your workflow, supercharged", subColor: "rgba(0,255,65,0.35)",
      btnBg: "transparent", btnColor: "#00ff41", btnBorder: "#00ff41", btnLabel: "$ ./start →",
      spotBg: "rgba(0,255,65,0.04)", spotBorder: "rgba(0,255,65,0.14)",
      spotTag: "⚡  Spotlit Feature", spotTitle: "AI Autocomplete", spotSub: "Hero placement · trending now",
      dots: [{ t: "10%", l: "80%", s: 5, c: "#00ff41", o: 0.35 }, { t: "55%", l: "90%", s: 3, c: "#00cc33", o: 0.25 }, { t: "75%", l: "12%", s: 6, c: "#00ff41", o: 0.2 }, { t: "30%", l: "6%", s: 4, c: "#00ff41", o: 0.15 }],
      rightLines: ["// updated to", "terminal green,", "monospace everything,", "AI spotlit in hero."],
    },
    {
      panelBg: "#ffffff",
      navLogoColor: "#7c3aed", navLinkColor: "rgba(100,60,200,0.35)",
      hl: ["Design at the", "speed of thought."], hlColor: "#1a1a18",
      hlFont: "'DM Sans',sans-serif", hlStyle: "normal", hlWeight: 700,
      sub: "Built for Figma Config 2025.", subColor: "rgba(26,26,24,0.38)",
      btnBg: "#7c3aed", btnColor: "#fff", btnBorder: "#7c3aed", btnLabel: "Start designing →",
      spotBg: "rgba(124,58,237,0.06)", spotBorder: "rgba(124,58,237,0.18)",
      spotTag: "✦  Spotlit Feature", spotTitle: "Component Library", spotSub: "Moved to hero · top-traffic feature",
      dots: [{ t: "15%", l: "82%", s: 8, c: "#7c3aed", o: 0.1 }, { t: "70%", l: "78%", s: 12, c: "#a855f7", o: 0.07 }, { t: "45%", l: "5%", s: 6, c: "#7c3aed", o: 0.08 }],
      rightLines: ["Updated to", "clean white grid,", "violet accents,", "Component Library,\nfront & centre."],
    },
    {
      panelBg: "linear-gradient(145deg,#0a0806 0%,#1a1208 100%)",
      navLogoColor: "#c87533", navLinkColor: "rgba(180,100,40,0.35)",
      hl: ["Forged", "in Darkness"], hlColor: "#c87533",
      hlFont: "'Cormorant Garamond',serif", hlStyle: "italic", hlWeight: 300,
      sub: "The age of fire draws near.", subColor: "rgba(180,100,30,0.5)",
      btnBg: "#6b3010", btnColor: "#f0d090", btnBorder: "#8b4513", btnLabel: "Begin quest →",
      spotBg: "rgba(200,120,50,0.08)", spotBorder: "rgba(200,120,50,0.18)",
      spotTag: "✦  Spotlit Feature", spotTitle: "Quest Mode", spotSub: "Ember palette · gothic type",
      dots: [{ t: "20%", l: "8%", s: 5, c: "#ff6600", o: 0.5 }, { t: "60%", l: "84%", s: 4, c: "#d4790a", o: 0.4 }, { t: "78%", l: "18%", s: 7, c: "#cc4400", o: 0.35 }, { t: "35%", l: "90%", s: 3, c: "#ff8800", o: 0.45 }],
      rightLines: ["Updated to", "ember gold,", "gothic serif,", "darkness as the aesthetic."],
    },
    {
      panelBg: "#78e000",
      navLogoColor: "#000", navLinkColor: "rgba(0,0,0,0.35)",
      hl: ["yeah", "i said it."], hlColor: "#000",
      hlFont: "'DM Sans',sans-serif", hlStyle: "normal", hlWeight: 800,
      sub: "no cap. this is the moment.", subColor: "rgba(0,0,0,0.42)",
      btnBg: "#000", btnColor: "#78e000", btnBorder: "#000", btnLabel: "ok →",
      spotBg: "rgba(0,0,0,0.07)", spotBorder: "rgba(0,0,0,0.14)",
      spotTag: "✦  Spotlit Feature", spotTitle: "Vibe Mode", spotSub: "Anti-grid · maximalist layout",
      dots: [{ t: "8%", l: "78%", s: 20, c: "#000", o: 0.04 }, { t: "72%", l: "5%", s: 28, c: "#000", o: 0.03 }, { t: "48%", l: "88%", s: 12, c: "#000", o: 0.05 }],
      rightLines: ["updated to", "lime green,", "heavy type,", "chaotic. on purpose."],
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setExampleIndex((i) => (i + 1) % examples.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible((v) => ({ ...v, [e.target.dataset.id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const ref = (id) => (el) => { sectionRefs.current[id] = el; };

  const fadeIn = (id, delay = 0) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0px)" : "translateY(28px)",
    transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #faf9f7; color: #1a1a18; font-family: 'DM Sans', sans-serif; }
        ::selection { background: #1a1a18; color: #faf9f7; }

        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 20px 48px; display: flex; align-items: center; justify-content: space-between; transition: background 0.4s ease, border-bottom 0.4s ease; }
        .nav.scrolled { background: rgba(250,249,247,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(26,26,24,0.08); }
        .nav-logo { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 500; letter-spacing: 0.04em; color: #1a1a18; }
        .nav-links { display: flex; gap: 36px; }
        .nav-links a { font-size: 13px; font-weight: 400; letter-spacing: 0.02em; color: rgba(26,26,24,0.55); text-decoration: none; transition: color 0.2s; }
        .nav-links a:hover { color: #1a1a18; }
        .nav-cta { font-size: 13px; font-weight: 500; letter-spacing: 0.04em; color: #1a1a18; background: transparent; border: 1px solid rgba(26,26,24,0.25); border-radius: 100px; padding: 9px 22px; cursor: pointer; transition: background 0.2s, color 0.2s, border-color 0.2s; text-decoration: none; }
        .nav-cta:hover { background: #1a1a18; color: #faf9f7; border-color: #1a1a18; }

        .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 140px 48px 80px; text-align: center; position: relative; overflow: hidden; }
        .hero-noise { position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E"); background-size: 200px; pointer-events: none; }
        .hero-orb { position: absolute; width: 680px; height: 680px; background: radial-gradient(circle, rgba(210,200,185,0.3) 0%, transparent 70%); top: 50%; left: 50%; transform: translate(-50%, -55%); pointer-events: none; }
        .hero-label { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(26,26,24,0.4); margin-bottom: 36px; opacity: 0; animation: fadeUp 0.8s ease 0.2s forwards; }
        .hero-headline { font-family: 'Cormorant Garamond', serif; font-size: clamp(58px, 8.5vw, 118px); font-weight: 300; line-height: 0.95; letter-spacing: -0.02em; color: #1a1a18; max-width: 900px; opacity: 0; animation: fadeUp 0.9s ease 0.35s forwards; }
        .hero-headline em { font-style: italic; font-weight: 300; color: rgba(26,26,24,0.35); }
        .hero-sub { font-size: 16px; font-weight: 300; line-height: 1.7; color: rgba(26,26,24,0.55); max-width: 480px; margin-top: 32px; opacity: 0; animation: fadeUp 0.9s ease 0.5s forwards; }

        .visual-ticker { margin-top: 56px; opacity: 0; animation: fadeUp 0.9s ease 0.6s forwards; display: flex; width: 100%; max-width: 900px; height: 420px; border-radius: 22px; overflow: hidden; border: 1px solid rgba(26,26,24,0.1); box-shadow: 0 32px 80px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.06); }
        .vt-left { width: 40%; background: #fff; padding: 36px 32px; display: flex; flex-direction: column; justify-content: center; gap: 18px; border-right: 1px solid rgba(26,26,24,0.07); flex-shrink: 0; }
        .vt-pill { display: inline-block; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(26,26,24,0.35); background: rgba(26,26,24,0.05); border-radius: 100px; padding: 4px 11px; margin-bottom: 8px; }
        .vt-row { display: flex; align-items: center; gap: 12px; }
        .vt-icon { font-size: 26px; line-height: 1; }
        .vt-text { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 400; color: #1a1a18; line-height: 1.15; }
        .vt-divider { display: flex; align-items: center; gap: 10px; margin: 2px 0; }
        .vt-divider-line { flex: 1; height: 1px; background: rgba(26,26,24,0.08); }
        .vt-divider-badge { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #faf9f7; background: #1a1a18; border-radius: 100px; padding: 5px 14px; white-space: nowrap; }
        .vt-dots { display: flex; gap: 6px; margin-top: 4px; }
        .vt-dot-step { width: 6px; height: 6px; border-radius: 50%; background: rgba(26,26,24,0.12); transition: background 0.4s ease; }
        .vt-dot-step.active { background: #1a1a18; }
        .vt-controls { display: flex; align-items: center; gap: 4px; }
        .vt-ctrl-btn { display: flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(26,26,24,0.14); background: transparent; color: rgba(26,26,24,0.45); cursor: pointer; transition: background 0.18s, color 0.18s, border-color 0.18s; }
        .vt-ctrl-btn:hover { background: rgba(26,26,24,0.07); color: #1a1a18; border-color: rgba(26,26,24,0.28); }
        .vt-ctrl-play { background: #1a1a18; color: #faf9f7; border-color: #1a1a18; }
        .vt-ctrl-play:hover { background: rgba(26,26,24,0.8); color: #faf9f7; border-color: rgba(26,26,24,0.8); }
        .vt-right { flex: 1; position: relative; overflow: hidden; }
        .vt-text-panel { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: 48px 52px; gap: 4px; animation: mockFade 0.45s ease; }
        .vt-text-line { display: block; font-size: clamp(28px, 4vw, 52px); line-height: 1.15; letter-spacing: -0.02em; animation: lineUp 0.5s ease both; }
        @keyframes lineUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .vt-particle { position: absolute; border-radius: 50%; pointer-events: none; }
        @keyframes mockFade { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }

        .waitlist-form { display: flex; gap: 10px; margin-top: 36px; opacity: 0; animation: fadeUp 0.9s ease 0.75s forwards; }
        .waitlist-input { font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 300; padding: 14px 22px; border-radius: 100px; border: 1px solid rgba(26,26,24,0.18); background: #fff; color: #1a1a18; outline: none; width: 280px; transition: border-color 0.2s; }
        .waitlist-input:focus { border-color: rgba(26,26,24,0.5); }
        .waitlist-input::placeholder { color: rgba(26,26,24,0.35); }
        .waitlist-btn { font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.03em; padding: 14px 28px; border-radius: 100px; background: #1a1a18; color: #faf9f7; border: none; cursor: pointer; transition: opacity 0.2s, transform 0.2s; white-space: nowrap; }
        .waitlist-btn:hover { opacity: 0.82; transform: scale(0.98); }
        .waitlist-count { font-size: 12px; font-weight: 300; color: rgba(26,26,24,0.4); margin-top: 16px; opacity: 0; animation: fadeUp 0.9s ease 0.9s forwards; }
        .success-msg { font-size: 14px; color: rgba(26,26,24,0.6); margin-top: 48px; letter-spacing: 0.02em; }

        .marquee-wrap { overflow: hidden; border-top: 1px solid rgba(26,26,24,0.08); border-bottom: 1px solid rgba(26,26,24,0.08); padding: 18px 0; background: #f5f3ef; }
        .marquee-track { display: flex; gap: 80px; width: max-content; animation: marquee 24s linear infinite; }
        .marquee-item { font-family: 'Cormorant Garamond', serif; font-size: 15px; font-weight: 400; font-style: italic; color: rgba(26,26,24,0.4); white-space: nowrap; letter-spacing: 0.04em; }
        .marquee-dot { color: rgba(26,26,24,0.2); }

        .section { padding: 140px 48px; max-width: 1200px; margin: 0 auto; }
        .section-divider { border: none; border-top: 1px solid rgba(26,26,24,0.08); margin: 0 48px; }
        .section-label { font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(26,26,24,0.35); margin-bottom: 28px; }
        .section-headline { font-family: 'Cormorant Garamond', serif; font-size: clamp(42px, 5.5vw, 76px); font-weight: 300; line-height: 1.05; letter-spacing: -0.015em; color: #1a1a18; max-width: 700px; }
        .section-headline em { font-style: italic; color: rgba(26,26,24,0.32); }
        .section-body { font-size: 16px; font-weight: 300; line-height: 1.8; color: rgba(26,26,24,0.55); max-width: 500px; margin-top: 28px; }

        .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 80px; border: 1px solid rgba(26,26,24,0.1); border-radius: 20px; overflow: hidden; }
        .feature-card { padding: 48px 40px; background: #fff; border-right: 1px solid rgba(26,26,24,0.08); transition: background 0.3s; }
        .feature-card:last-child { border-right: none; }
        .feature-card:hover { background: #f7f5f1; }
        .feature-num { font-family: 'Cormorant Garamond', serif; font-size: 13px; font-weight: 400; font-style: italic; color: rgba(26,26,24,0.25); margin-bottom: 32px; }
        .feature-title { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 400; line-height: 1.25; color: #1a1a18; margin-bottom: 16px; letter-spacing: -0.01em; }
        .feature-desc { font-size: 13px; font-weight: 300; line-height: 1.75; color: rgba(26,26,24,0.5); }

        .alive-section { padding: 160px 48px; background: #1a1a18; text-align: center; }
        .alive-headline { font-family: 'Cormorant Garamond', serif; font-size: clamp(52px, 7vw, 100px); font-weight: 300; line-height: 1.0; color: #faf9f7; letter-spacing: -0.02em; max-width: 800px; margin: 0 auto; }
        .alive-headline em { font-style: italic; color: rgba(250,249,247,0.3); }
        .alive-sub { font-size: 16px; font-weight: 300; line-height: 1.8; color: rgba(250,249,247,0.45); max-width: 520px; margin: 32px auto 0; }
        .alive-tags { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 56px; }
        .alive-tag { font-size: 12px; font-weight: 400; letter-spacing: 0.08em; color: rgba(250,249,247,0.4); border: 1px solid rgba(250,249,247,0.12); border-radius: 100px; padding: 8px 18px; transition: border-color 0.2s, color 0.2s; }
        .alive-tag:hover { border-color: rgba(250,249,247,0.4); color: rgba(250,249,247,0.75); }

        .steps { display: flex; flex-direction: column; gap: 0; margin-top: 80px; }
        .step { display: grid; grid-template-columns: 80px 1fr; gap: 32px; padding: 48px 0; border-top: 1px solid rgba(26,26,24,0.08); align-items: start; }
        .step:last-child { border-bottom: 1px solid rgba(26,26,24,0.08); }
        .step-num { font-family: 'Cormorant Garamond', serif; font-size: 14px; font-style: italic; color: rgba(26,26,24,0.25); padding-top: 4px; }
        .step-title { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 400; color: #1a1a18; margin-bottom: 12px; letter-spacing: -0.01em; }
        .step-desc { font-size: 14px; font-weight: 300; line-height: 1.8; color: rgba(26,26,24,0.5); max-width: 520px; }

        .terminal { background: #111; border-radius: 14px; padding: 32px; margin-top: 64px; font-family: 'SF Mono', 'Fira Code', monospace; font-size: 12px; line-height: 2; color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.06); }
        .terminal-bar { display: flex; gap: 7px; margin-bottom: 24px; }
        .t-dot { width: 11px; height: 11px; border-radius: 50%; }
        .t-red { background: #ff5f56; } .t-yellow { background: #ffbd2e; } .t-green { background: #27c93f; }
        .t-line { display: block; }
        .t-green-text { color: #27c93f; }
        .t-dim { color: rgba(255,255,255,0.2); }
        .t-accent { color: #a8d8a8; }

        .footer { border-top: 1px solid rgba(26,26,24,0.08); padding: 32px 48px; display: flex; justify-content: space-between; align-items: center; }
        .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 400; letter-spacing: 0.04em; color: rgba(26,26,24,0.4); }
        .footer-note { font-size: 12px; font-weight: 300; color: rgba(26,26,24,0.3); letter-spacing: 0.02em; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        @media (max-width: 768px) {
          .nav { padding: 16px 24px; } .nav-links { display: none; }
          .hero { padding: 120px 24px 60px; } .section { padding: 80px 24px; }
          .features-grid { grid-template-columns: 1fr; }
          .feature-card { border-right: none; border-bottom: 1px solid rgba(26,26,24,0.08); }
          .waitlist-form { flex-direction: column; } .waitlist-input { width: 100%; }
          .footer { flex-direction: column; gap: 12px; text-align: center; }
          .visual-ticker { flex-direction: column; height: auto; max-width: 100%; }
          .vt-left { width: 100%; border-right: none; border-bottom: 1px solid rgba(26,26,24,0.07); padding: 24px; }
          .vt-right { height: 280px; }
        }
      `}</style>

      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">Nwaap</div>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#waitlist">Pricing</a>
        </div>
        <a href="#waitlist" className="nav-cta">Join Waitlist</a>
      </nav>

      <section className="hero" id="waitlist">
        <div className="hero-noise" />
        <div className="hero-orb" />
        <p className="hero-label">Early Access — Nwaap</p>
        <h1 className="hero-headline">
          Your app, reshaped by <em>whatever the world wants right now.</em>
        </h1>
        <p className="hero-sub">
          Tell Nwaap who your users are. It watches what they're obsessed with. Then it automatically transforms your entire app — themes, visuals, copy, integrations — to match. Every week. Without you touching a thing.
        </p>

        {/* VISUAL TICKER */}
        <div className="visual-ticker">
          {/* LEFT — inputs */}
          <div className="vt-left">
            <div>
              <span className="vt-pill">Audience</span>
              <div className="vt-row">
                <span className="vt-icon">{examples[exampleIndex].audienceIcon}</span>
                <span className="vt-text">{examples[exampleIndex].audience}</span>
              </div>
            </div>

            <div className="vt-divider">
              <div className="vt-divider-line" />
              <span className="vt-divider-badge">↓ Nwaap transforms</span>
              <div className="vt-divider-line" />
            </div>

            <div>
              <span className="vt-pill">Trending now</span>
              <div className="vt-row">
                <span className="vt-icon">{examples[exampleIndex].trendIcon}</span>
                <span className="vt-text">{examples[exampleIndex].trend}</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
              <div className="vt-dots">
                {examples.map((_, i) => (
                  <div
                    key={i}
                    className={`vt-dot-step${i === exampleIndex ? " active" : ""}`}
                    onClick={() => { setExampleIndex(i); setIsPaused(true); }}
                    style={{ cursor: "pointer" }}
                  />
                ))}
              </div>
              <div className="vt-controls">
                <button className="vt-ctrl-btn" onClick={() => { setExampleIndex((i) => (i - 1 + examples.length) % examples.length); setIsPaused(true); }} title="Previous">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button className="vt-ctrl-btn vt-ctrl-play" onClick={() => setIsPaused((p) => !p)} title={isPaused ? "Play" : "Pause"}>
                  {isPaused ? (
                    <svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor"><path d="M1 1.5l9 4.5-9 4.5V1.5z" /></svg>
                  ) : (
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><rect x="0" y="0" width="3.5" height="12" rx="1" /><rect x="6.5" y="0" width="3.5" height="12" rx="1" /></svg>
                  )}
                </button>
                <button className="vt-ctrl-btn" onClick={() => { setExampleIndex((i) => (i + 1) % examples.length); setIsPaused(true); }} title="Next">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — themed text panel */}
          {(() => {
            const mc = mockConfigs[exampleIndex];
            return (
              <div className="vt-right" style={{ background: mc.panelBg }}>
                {/* Ambient particles */}
                {mc.dots.map((d, i) => (
                  <div key={i} className="vt-particle" style={{ top: d.t, left: d.l, width: d.s, height: d.s, background: d.c, opacity: d.o }} />
                ))}
                <div className="vt-text-panel" key={exampleIndex}>
                  {mc.rightLines.map((line, i) => (
                    <span
                      key={i}
                      className="vt-text-line"
                      style={{
                        fontFamily: mc.hlFont,
                        fontStyle: i === 0 ? "normal" : mc.hlStyle,
                        fontWeight: mc.hlWeight,
                        color: i === 0 ? mc.hlColor + "55" : mc.hlColor,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        <div className="w-full flex justify-center gap-6">
          <div className="">
            <p className="text-xl">Keeps your product in mind</p>
          </div>
          <div className="">
            <p className="text-xl">Works Faster</p>
          </div>
          <div className="">
            <p className="text-xl">Optimized for SEO</p>
          </div>
        </div>

        {!submitted ? (
          <>
            <div className="waitlist-form">
              <input className="waitlist-input" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && email && setSubmitted(true)} />
              <Link href='/waitlist'>
                <button className="waitlist-btn" onClick={() => email && setSubmitted(true)}>Join Waitlist</button>

              </Link>
            </div>
            <p className="waitlist-count">2,400+ founders already waiting · Free · No credit card</p>
          </>
        ) : (
          <p className="success-msg">You're in. We'll reach out before anyone else.</p>
        )}
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {["Audience-aware themes", "Trending topic detection", "Auto visual refresh", "Copy that converts", "API sync", "GitHub PR workflow",
            "Audience-aware themes", "Trending topic detection", "Auto visual refresh", "Copy that converts", "API sync", "GitHub PR workflow"
          ].map((item, i) => (
            <span key={i} className="marquee-item">{item} <span className="marquee-dot">◦</span></span>
          ))}
        </div>
      </div>

      <section className="section" id="about">
        <div ref={ref("problem")} data-id="problem" style={fadeIn("problem")}>
          <p className="section-label">The problem with static apps</p>
          <h2 className="text-4xl font-bold">
            {/* Your users aren't generic. They're fans of things, followers of trends, part of cultural moments. When something blows up in their world — a show, a tool, a movement — it changes what feels exciting and relevant to them. */}
            Your Users are fans of something, followers of Trends, parts of cultural movement. A new thing changes what's relevent & exciting to them.
          </h2>
          <p className="section-body">
            Your users aren't generic. They're fans of things, followers of trends, part of cultural moments. When something blows up in their world — a show, a tool, a movement — it changes what feels exciting and relevant to them.
            <br /><br />
            A static app that looks the same every week feels invisible to them. Nwaap makes your app speak their current language — automatically reshaping the entire experience around whatever they're living in right now. For any audience. Any niche. Any trend.
          </p>
        </div>
      </section>

      <hr className="section-divider" />

      <section className="section" id="features">
        <div ref={ref("features")} data-id="features" style={fadeIn("features")}>
          <p className="section-label">What Nwaap transforms</p>
          <h2 className="section-headline">
            Not just copy. The entire<br /><em>experience, rebuilt for now. Conversion rates increase...</em>
          </h2>
        </div>
        <div ref={ref("grid")} data-id="grid" style={fadeIn("grid", 0.15)}>
          <div className="features-grid">
            <div className="feature-card">
              <p className="feature-num">01 —</p>
              <h3 className="feature-title">Themes, visuals & copy reshaped around what your audience is living in</h3>
              <p className="feature-desc">
                Nwaap detects what's trending for your specific audience — not the whole internet, just your users. Then it transforms your app: color palette, visual style, animations, tone, and headlines all shift to match the cultural moment they're in. School kids obsessed with Stranger Things get a red, Upside Down experience. Developers excited about a new AI tool get a dark, code-native interface. It's your same app — redesigned for right now.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-num">02 —</p>
              <h3 className="feature-title">Integrations & APIs kept current — automatically, before anything breaks</h3>
              <p className="feature-desc">
                Every tool your app relies on changes constantly. Nwaap watches those changelogs, generates the updated code, and surfaces it as a ready-to-merge pull request. You approve in one click. Your app keeps working while your competitors scramble to catch up.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-num">03 —</p>
              <h3 className="feature-title">Every change shipped via GitHub — no manual work, full control</h3>
              <p className="feature-desc">
                Every transformation Nwaap generates — visual, copy, or code — arrives in your GitHub as a reviewable pull request. You stay in complete control. Review it, tweak it, merge it. You spend minutes on what used to take days.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="alive-section">
        <div ref={ref("alive")} data-id="alive" style={{ ...fadeIn("alive"), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 className="alive-headline">
            Your app should feel like it was<br /><em>built for this exact moment.</em>
          </h2>
          <p className="alive-sub">
            Every audience has a cultural pulse. Nwaap finds it, tracks it, and reshapes your product around it — so every visitor lands on something that feels like it was made specifically for them, right now.
          </p>
          <div className="alive-tags">
            {["School kids", "Developers", "Designers", "Founders", "Gamers", "Finance users", "Fitness fans", "Gen Z", "Any niche. Any audience."].map((t) => (
              <span key={t} className="alive-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <section className="section" id="how">
        <div ref={ref("how")} data-id="how" style={fadeIn("how")}>
          <p className="section-label">How it works</p>
          <h2 className="section-headline">
            You define your audience.<br /><em>Nwaap handles everything else.</em>
          </h2>
        </div>
        <div ref={ref("steps")} data-id="steps" style={fadeIn("steps", 0.15)}>
          <div className="steps">
            {[
              { title: "Connect your app", desc: "Link your GitHub repo and your live URL. Nwaap reads your codebase, your current design, and your existing copy. Setup takes under an hour. No agency, no consultant, no painful onboarding." },
              { title: "Tell Nwaap who your users are", desc: "Define your audience once — school kids, developers, designers, gamers, whoever. This is the only thing Nwaap needs from you. Everything it does from here is filtered through that exact lens." },
              { title: "Nwaap detects what they're obsessed with", desc: "It monitors cultural trends, launch events, social momentum, and audience signals — continuously, for your specific users. When something relevant breaks through, Nwaap doesn't wait for you to notice. It starts building." },
              { title: "Your app transforms. You approve in one click.", desc: "Every update — visuals, themes, animations, copy, integrations — arrives as a reviewable pull request. You approve in seconds. Your users land on an experience that feels like it was designed specifically for them, at this exact moment in their world." },
            ].map((s, i) => (
              <div className="step" key={i}>
                <span className="step-num">0{i + 1}</span>
                <div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="terminal">
            <div className="terminal-bar">
              <span className="t-dot t-red" /><span className="t-dot t-yellow" /><span className="t-dot t-green" />
            </div>
            <span className="t-line t-dim">$ nwaap watch --repo ./my-app --audience "school kids"</span>
            <span className="t-line t-dim">————————————————————————————————</span>
            <span className="t-line"><span className="t-green-text">✓</span> Trend detected: "Stranger Things S5" +820% among your audience this week</span>
            <span className="t-line t-accent">  → Generating deep red palette, Upside Down particle effects, Demogorgon motifs...</span>
            <span className="t-line t-accent">  → Rewriting hero copy in fan-culture tone...</span>
            <span className="t-line"><span className="t-green-text">✓</span> PR #31 ready: "Stranger Things theme drop" — awaiting your approval</span>
            <span className="t-line"> </span>
            <span className="t-line t-dim">$ nwaap watch --repo ./my-app --audience "developers"</span>
            <span className="t-line t-dim">————————————————————————————————</span>
            <span className="t-line"><span className="t-green-text">✓</span> Trend detected: "Cursor AI" dominating developer conversations globally</span>
            <span className="t-line t-accent">  → Switching to dark IDE aesthetic, rewriting copy in workflow-native language...</span>
            <span className="t-line"><span className="t-green-text">✓</span> PR #32 ready: "Dev-mode landing refresh" — awaiting your approval</span>
            <span className="t-line"> </span>
            <span className="t-line t-dim">Your app speaks their language. Always.</span>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      <div className="alive-section" style={{ padding: "120px 48px" }}>
        <div ref={ref("cta")} data-id="cta" style={{ ...fadeIn("cta"), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 className="alive-headline" style={{ fontSize: "clamp(44px,6vw,82px)" }}>
            Your users are living in the moment.<br /><em>Your app should too.</em>
          </h2>
          <p style={{ color: "rgba(250,249,247,0.32)", fontSize: "14px", fontWeight: 300, marginTop: "20px", maxWidth: "420px", textAlign: "center", lineHeight: 1.7 }}>
            Join the waitlist. Tell us your audience. Lock in founder pricing before we launch.
          </p>
          {!submitted ? (
            <div className="waitlist-form" style={{ marginTop: "36px" }}>
              <input className="waitlist-input" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ background: "rgba(255,255,255,0.06)", color: "#faf9f7", borderColor: "rgba(255,255,255,0.15)" }} />
              <Link href='/waitlist'>
                <button className="waitlist-btn" onClick={() => email && setSubmitted(true)} style={{ background: "#faf9f7", color: "#1a1a18" }}>Join Waitlist</button>
              </Link>
            </div>
          ) : (
            <p style={{ color: "rgba(250,249,247,0.5)", marginTop: "48px", fontSize: "14px" }}>You're in. You'll hear from us before anyone else does.</p>
          )}
          <p style={{ color: "rgba(250,249,247,0.2)", fontSize: "12px", marginTop: "16px" }}>2,400+ founders waiting · Free to join · No credit card required</p>
        </div>
      </div>

      <footer className="footer">
        <span className="footer-logo">Nwaap</span>
        <span className="footer-note">© 2025 Nwaap. Your app, always in the moment.</span>
      </footer>
    </>
  );
}