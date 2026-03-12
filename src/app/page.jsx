"use client";
import { useState, useEffect, useRef } from "react";
import Link from 'next/link';

export default function NwaapLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const [exampleIndex, setExampleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRefs = useRef({});

  const examples = [
    { audience: "Clothing brand", audienceIcon: "👗", trend: "Quiet Luxury", trendIcon: "🤍" },
    { audience: "Energy drink brand", audienceIcon: "⚡", trend: "FIFA World Cup", trendIcon: "⚽" },
    { audience: "Skincare brand", audienceIcon: "✨", trend: "Clean girl aesthetic", trendIcon: "🌿" },
    { audience: "Streetwear brand", audienceIcon: "🧢", trend: "Supreme drop culture", trendIcon: "🔴" },
    { audience: "Coffee brand", audienceIcon: "☕", trend: "Brat summer", trendIcon: "💚" },
  ];

  const mockConfigs = [
    {
      actions: [
        "Detected trend: Quiet Luxury +640% this week",
        "Updated hero background to muted linen palette",
        "Switched typography to editorial light serif",
        "Rewrote hero copy in minimal, considered tone",
        "Spotlit 'The Cashmere Edit' in hero section",
        "Removed high-contrast CTAs, softened to match aesthetic",
      ],
    },
    {
      actions: [
        "Detected trend: FIFA World Cup peaking for audience",
        "Updated hero background to electric deep navy",
        "Switched headline font to bold, high-impact sans-serif",
        "Rewrote copy with urgency and match-day energy",
        "Spotlit 'Match Day Pack' in hero — trend-aligned drop",
        "Added scarcity signal to CTA copy",
      ],
    },
    {
      actions: [
        "Detected trend: Clean Girl Aesthetic surging",
        "Updated background to soft sage and warm cream",
        "Switched to trust-first, ingredient-led copy tone",
        "Spotlit '3-Ingredient Serum' in hero section",
        "Removed clutter — stripped page to essentials",
        "Updated CTA to 'Shop clean →' for tone alignment",
      ],
    },
    {
      actions: [
        "Detected trend: Supreme Drop Culture spiking",
        "Updated hero background to full red — maximum urgency",
        "Switched to bold white heavy type throughout",
        "Rewrote hero copy with scarcity and drop language",
        "Spotlit 'Box Logo Tee' with limited-stock signal",
        "Shortened CTA to 'Get it →' — frictionless urgency",
      ],
    },
    {
      actions: [
        "Detected trend: Brat Summer dominating audience feeds",
        "Updated hero background to lime green",
        "Switched to heavy, chaotic anti-design typography",
        "Rewrote copy in unfiltered, anti-corporate tone",
        "Spotlit 'The Brat Blend' as culture-timed hero drop",
        "Removed polish — rawness is the aesthetic",
      ],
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
        .vt-right { flex: 1; position: relative; overflow: hidden; background: #faf9f7; }
        .vt-todo-panel { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 36px 40px; gap: 0; animation: mockFade 0.45s ease; }
        .vt-todo-header { font-size: 10px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(26,26,24,0.28); margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid rgba(26,26,24,0.07); }
        .vt-todo-item { display: flex; align-items: flex-start; gap: 12px; padding: 9px 0; border-bottom: 1px solid rgba(26,26,24,0.05); animation: todoIn 0.4s ease both; }
        .vt-todo-item:last-child { border-bottom: none; }
        .vt-todo-check { width: 16px; height: 16px; border-radius: 4px; background: #1a1a18; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
        .vt-todo-check svg { display: block; }
        .vt-todo-text { font-size: 12px; font-weight: 300; color: rgba(26,26,24,0.65); line-height: 1.5; }
        .vt-todo-text strong { font-weight: 500; color: #1a1a18; }
        @keyframes todoIn { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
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

        .zero-section { padding: 120px 48px; background: #f5f3ef; }
        .zero-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 72px; }
        .zero-item { background: #fff; padding: 48px 40px; }
        .zero-item:first-child { border-radius: 16px 0 0 16px; }
        .zero-item:last-child { border-radius: 0 16px 16px 0; }
        .zero-num { font-family: 'Cormorant Garamond', serif; font-size: 64px; font-weight: 300; font-style: italic; color: rgba(26,26,24,0.06); line-height: 1; margin-bottom: 24px; }
        .zero-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; color: #1a1a18; margin-bottom: 12px; line-height: 1.25; }
        .zero-desc { font-size: 13px; font-weight: 300; line-height: 1.75; color: rgba(26,26,24,0.48); }
        .zero-badge { display: inline-block; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(26,26,24,0.35); border: 1px solid rgba(26,26,24,0.1); border-radius: 100px; padding: 5px 12px; margin-bottom: 20px; }

        .intel-section { padding: 140px 48px; background: #1a1a18; }
        .intel-section .section-label { color: rgba(250,249,247,0.3); }
        .intel-section .section-headline { color: #faf9f7; max-width: 640px; }
        .intel-section .section-headline em { color: rgba(250,249,247,0.28); }
        .intel-section .section-body { color: rgba(250,249,247,0.45); max-width: 520px; }
        .intel-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 80px; }
        .intel-card { background: rgba(250,249,247,0.04); border: 1px solid rgba(250,249,247,0.07); border-radius: 0; padding: 52px 48px; position: relative; overflow: hidden; transition: background 0.3s; }
        .intel-card:first-child { border-radius: 16px 0 0 16px; }
        .intel-card:last-child { border-radius: 0 16px 16px 0; }
        .intel-card:hover { background: rgba(250,249,247,0.07); }
        .intel-card-num { font-family: 'Cormorant Garamond', serif; font-size: 11px; font-style: italic; color: rgba(250,249,247,0.2); letter-spacing: 0.12em; margin-bottom: 28px; }
        .intel-card-title { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 400; color: #faf9f7; line-height: 1.2; margin-bottom: 20px; letter-spacing: -0.01em; }
        .intel-card-body { font-size: 13px; font-weight: 300; line-height: 1.8; color: rgba(250,249,247,0.42); margin-bottom: 32px; }
        .intel-example { background: rgba(250,249,247,0.05); border: 1px solid rgba(250,249,247,0.08); border-radius: 10px; padding: 16px 20px; }
        .intel-example-label { font-size: 10px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(250,249,247,0.25); margin-bottom: 8px; }
        .intel-example-text { font-size: 12px; font-weight: 300; line-height: 1.7; color: rgba(250,249,247,0.5); font-style: italic; }
        .intel-brand-row { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 2px; }
        .intel-brand-card { background: rgba(250,249,247,0.03); border: 1px solid rgba(250,249,247,0.06); border-radius: 10px; padding: 24px 28px; margin-top: 48px; }
        .intel-brand-card:first-child { border-radius: 10px 0 0 10px; margin-right: 0; }
        .intel-brand-card:last-child { border-radius: 0 10px 10px 0; }
        .intel-brand-label { font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(250,249,247,0.22); margin-bottom: 10px; }
        .intel-brand-title { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 400; color: rgba(250,249,247,0.75); margin-bottom: 8px; }
        .intel-brand-desc { font-size: 12px; font-weight: 300; line-height: 1.65; color: rgba(250,249,247,0.35); }

        .footer { border-top: 1px solid rgba(26,26,24,0.08); padding: 32px 48px; display: flex; justify-content: space-between; align-items: center; }
        .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 400; letter-spacing: 0.04em; color: rgba(26,26,24,0.4); }
        .footer-note { font-size: 12px; font-weight: 300; color: rgba(26,26,24,0.3); letter-spacing: 0.02em; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        @media (max-width: 768px) {
          .nav { padding: 16px 24px; } .nav-links { display: none; }
          .hero { padding: 120px 24px 60px; } .section { padding: 80px 24px; }
          .intel-grid { grid-template-columns: 1fr; }
          .intel-card:first-child { border-radius: 16px 16px 0 0; }
          .intel-card:last-child { border-radius: 0 0 16px 16px; }
          .intel-brand-row { grid-template-columns: 1fr; }
          .features-grid { grid-template-columns: 1fr; }
          .zero-grid { grid-template-columns: 1fr; }
          .zero-item:first-child { border-radius: 16px 16px 0 0; }
          .zero-item:last-child { border-radius: 0 0 16px 16px; }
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
        <a href="#waitlist" className="nav-cta">Get early access</a>
      </nav>

      <section className="hero" id="waitlist">
        <div className="hero-noise" />
        <div className="hero-orb" />
        <p className="hero-label">Early Access — Nwaap · Built for New Brands</p>
        <h1 className="hero-headline">
          Your brand, reshaped by <em>whatever your audience is obsessed with right now.</em>
        </h1>
        <p className="hero-sub">
          Tell Nwaap who your customers are. It watches what they're into. Then it transforms your brand page — visuals, copy, spotlight products — to match. Attention first. Retention second. Conversion follows.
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

          {/* RIGHT — todo list of completed actions */}
          {(() => {
            const mc = mockConfigs[exampleIndex];
            return (
              <div className="vt-right">
                <div className="vt-todo-panel" key={exampleIndex}>
                  <p className="vt-todo-header">Nwaap · changes applied</p>
                  {mc.actions.map((action, i) => {
                    const bold = action.match(/^(Detected trend:|Spotlit|Updated|Switched|Rewrote|Removed|Added|Shortened)/);
                    const parts = bold ? action.split(/(^[^:—]+[:—]\s*)/) : null;
                    return (
                      <div key={i} className="vt-todo-item" style={{ animationDelay: `${i * 0.07}s` }}>
                        <div className="vt-todo-check">
                          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                            <path d="M1 3.5L3.5 6L8 1" stroke="#faf9f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <span className="vt-todo-text">
                          {action.includes(":") ? (
                            <>
                              <strong>{action.split(":")[0]}:</strong>
                              {action.split(":").slice(1).join(":")}
                            </>
                          ) : action}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>

        {!submitted ? (
          <>
            <div className="waitlist-form">
              <input className="waitlist-input" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && email && setSubmitted(true)} />
              <Link href="/waitlist"><button className="waitlist-btn">Join waitlist →</button></Link>
            </div>
            <p className="waitlist-count">2,400+ founders already waiting · Free · No credit card</p>
          </>
        ) : (
          <p className="success-msg">You're in. We'll reach out before anyone else.</p>
        )}
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {["Attention that sticks", "Retention through relevance", "Trend-timed product spotlights", "Brand pages that feel alive", "Cultural moment detection", "Zero manual effort",
            "Attention that sticks", "Retention through relevance", "Trend-timed product spotlights", "Brand pages that feel alive", "Cultural moment detection", "Zero manual effort"
          ].map((item, i) => (
            <span key={i} className="marquee-item">{item} <span className="marquee-dot">◦</span></span>
          ))}
        </div>
      </div>

      <section className="section" id="about">
        <div ref={ref("problem")} data-id="problem" style={fadeIn("problem")}>
          <p className="section-label">The problem with static brand pages</p>
          <h2 className="section-headline">
            Attention is won in seconds. A static brand page <em>loses it before you even try.</em>
          </h2>
          <p className="section-body">
            Your customers live inside cultural moments — trends, aesthetics, drops, movements. When something blows up in their world, they expect the brands they love to reflect it. A page that looks the same every week feels like a brand that stopped caring.
            <br /><br />
            Attention fades into retention when people feel seen. Retention compounds into conversion when that feeling stays consistent. Nwaap keeps your brand page locked onto what your audience is living in — automatically, every week, without you lifting a finger.
          </p>
        </div>
      </section>

      <section className="intel-section">
        <div ref={ref("intel")} data-id="intel" style={fadeIn("intel")}>
          <p className="section-label">How Nwaap actually knows</p>
          <h2 className="section-headline">
            Not just trend-following.<br /><em>Audience intelligence.</em>
          </h2>
          <p className="section-body">
            The question every founder asks: how does it know what will actually convert — not just what looks on-trend? The answer is that Nwaap doesn't start with trends. It starts with your specific audience, then maps trends onto them.
          </p>
        </div>

        <div ref={ref("intelgrid")} data-id="intelgrid" style={fadeIn("intelgrid", 0.15)}>
          <div className="intel-grid">

            {/* Signal 1 — Audience sampling */}
            <div className="intel-card">
              <p className="intel-card-num">Signal 01 —</p>
              <h3 className="intel-card-title">You describe your audience. Nwaap figures out who they really are.</h3>
              <p className="intel-card-body">
                Give Nwaap a sample — an Instagram page, a Reddit community, a short description. Its ML compares that sample against personality and behavioral data across thousands of consumer profiles to build a precise model of your audience: what they respond to, what they ignore, what makes them trust a brand versus scroll past it.
              </p>
              <div className="intel-example">
                <p className="intel-example-label">Example input</p>
                <p className="intel-example-text">"My audience looks like this Instagram page..." or "These are the kind of people who buy from me..." — Nwaap handles the rest.</p>
              </div>
            </div>

            {/* Signal 2 — Community signals */}
            <div className="intel-card">
              <p className="intel-card-num">Signal 02 —</p>
              <h3 className="intel-card-title">It monitors the communities your customers actually live in.</h3>
              <p className="intel-card-body">
                Nwaap connects to the communities your audience is active in — subreddits, forums, social threads — and watches what's gaining traction in real time. Not generic internet trends. The specific conversations, aesthetics, and signals your customers are already responding to this week. That's what gets applied to your page.
              </p>
              <div className="intel-example">
                <p className="intel-example-label">Example</p>
                <p className="intel-example-text">Your buyers are active in r/streetwear. A colorway drops and dominates the thread. Nwaap detects the spike and builds the update before you even see the post.</p>
              </div>
            </div>

          </div>

          {/* Brand-aware changes row */}
          <div style={{ marginTop: 2 }}>
            <div className="intel-grid" style={{ marginTop: 0 }}>
              <div className="intel-card" style={{ borderRadius: "0 0 0 16px", borderTop: "none" }}>
                <p className="intel-card-num">Brand-aware —</p>
                <h3 className="intel-card-title">Changes are calibrated to what your brand type actually needs.</h3>
                <p className="intel-card-body">
                  Nwaap doesn't apply the same logic to every brand. A consumer lifestyle brand gets full aesthetic transformation — palette, typography, animations, copy tone. A product built for professionals gets something different: keyword repositioning, feature spotlighting, trust-signal copy — because for that audience, value converts more than vibes. The system reads your brand's standards first, then decides how far to go.
                </p>
                <div className="intel-brand-row">
                  <div className="intel-brand-card">
                    <p className="intel-brand-label">Consumer brand</p>
                    <p className="intel-brand-title">Full aesthetic shift</p>
                    <p className="intel-brand-desc">Palette, typography, animations, copy tone — everything transforms to match the cultural moment.</p>
                  </div>
                  <div className="intel-brand-card" style={{ borderRadius: "0 10px 10px 0", borderLeft: "none" }}>
                    <p className="intel-brand-label">B2B / professional product</p>
                    <p className="intel-brand-title">Keyword & copy shift</p>
                    <p className="intel-brand-desc">Right keywords in the right positions, key feature spotlit in hero — relevance without sacrificing trust.</p>
                  </div>
                </div>
              </div>
              <div className="intel-card" style={{ borderRadius: "0 0 16px 0", borderTop: "none", borderLeft: "none" }}>
                <p className="intel-card-num">ML + AI —</p>
                <h3 className="intel-card-title">Advanced ML reasoning — not just prompting an AI and hoping.</h3>
                <p className="intel-card-body">
                  Nwaap doesn't dump everything into a language model and ask it to redesign your page. It uses ML to analyze audience behavior, map trend signals, and reason about what changes are likely to perform — then uses AI capabilities to execute those specific changes precisely. The intelligence and the execution are separate layers. That's what makes it reliable, not just creative.
                </p>
                <div className="intel-example" style={{ marginTop: 24 }}>
                  <p className="intel-example-label">The difference</p>
                  <p className="intel-example-text">Most AI tools guess. Nwaap infers — from your audience's actual behavioral signals — then acts on what it knows.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      <section className="section" id="features">
        <div ref={ref("features")} data-id="features" style={fadeIn("features")}>
          <p className="section-label">What Nwaap transforms</p>
          <h2 className="section-headline">
            Attention. Retention.<br /><em>Then conversion.</em>
          </h2>
        </div>
        <div ref={ref("grid")} data-id="grid" style={fadeIn("grid", 0.15)}>
          <div className="features-grid">
            <div className="feature-card">
              <p className="feature-num">01 —</p>
              <h3 className="feature-title">Visuals & copy that make your audience stop scrolling and stay</h3>
              <p className="feature-desc">
                Nwaap detects what's trending for your specific audience — not the whole internet, just your customers. A clothing brand targeting Gen Z during brat summer gets lime green, heavy type, anti-corporate energy. A skincare brand during clean girl season gets soft sage, ingredient-led trust copy. The same brand. Completely different feeling. Matched to the exact moment your customer is living in — which is what turns attention into time-on-page.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-num">02 —</p>
              <h3 className="feature-title">Trend-timed product spotlights that move the right thing to your hero</h3>
              <p className="feature-desc">
                Retention isn't just aesthetic — it's showing people the right product at the right cultural moment. When a trend spikes for your audience, Nwaap doesn't just retheme your page. It surfaces the product in your catalog most aligned with that moment and moves it to your hero. Right product. Right moment. That's what converts browsers into buyers.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-num">03 —</p>
              <h3 className="feature-title">Every update delivered as a pull request — you stay in control, always</h3>
              <p className="feature-desc">
                Every transformation Nwaap generates — visual refresh, copy rewrite, product spotlight — arrives in your GitHub as a reviewable pull request. You approve in one click. Your brand page updates. Your customers land on something that feels alive. You spent thirty seconds. They stayed three minutes longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="alive-section">
        <div ref={ref("alive")} data-id="alive" style={{ ...fadeIn("alive"), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 className="alive-headline">
            Attention without retention<br />is just <em>expensive traffic.</em>
          </h2>
          <p className="alive-sub">
            Brands that feel culturally alive keep people longer. People who stay longer trust more. People who trust more buy — and come back. Nwaap closes that loop automatically, for any brand, any audience, any moment.
          </p>
          <div className="alive-tags">
            {["Clothing brands", "Drink brands", "Skincare brands", "Streetwear", "Food brands", "Lifestyle brands", "Beauty brands", "Wellness brands", "Any new brand."].map((t) => (
              <span key={t} className="alive-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <section className="section" id="how">
        <div ref={ref("how")} data-id="how" style={fadeIn("how")}>
          <p className="section-label">How it works</p>
          <h2 className="section-headline">
            You define your brand.<br /><em>Nwaap keeps it alive.</em>
          </h2>
        </div>
        <div ref={ref("steps")} data-id="steps" style={fadeIn("steps", 0.15)}>
          <div className="steps">
            {[
              { title: "Connect your brand page", desc: "Link your GitHub repo and your live URL. Nwaap reads your current design, copy, and product catalog. Setup takes under an hour. No agency, no designer, no painful onboarding." },
              { title: "Tell Nwaap who your customers are", desc: "Define your audience once — Gen Z, streetwear fans, wellness seekers, whoever your brand is for. This is the only thing Nwaap needs from you. Everything it does from here is filtered through that exact lens." },
              { title: "Nwaap detects what they're obsessed with this week", desc: "It monitors cultural trends, social momentum, aesthetic movements, and community signals — continuously, for your specific audience. When something relevant breaks through, Nwaap doesn't wait for you to notice. It starts building the update." },
              { title: "Your brand page transforms. You approve in one click.", desc: "Every update — palette, copy, hero product spotlight — arrives as a reviewable pull request. You approve in seconds. Your customers land on a page that feels like it was made for this exact moment in their world. Attention captured. Retention earned. Conversion follows." },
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
            <span className="t-line t-dim">$ nwaap watch --repo ./brand-site --audience "gen z clothing"</span>
            <span className="t-line t-dim">————————————————————————————————</span>
            <span className="t-line"><span className="t-green-text">✓</span> Trend detected: "Quiet Luxury" +640% in your audience segment this week</span>
            <span className="t-line t-accent">  → Switching to muted linen palette, editorial spacing, minimal copy...</span>
            <span className="t-line t-accent">  → Spotlighting "The Cashmere Edit" in hero — highest relevance to trend...</span>
            <span className="t-line"><span className="t-green-text">✓</span> PR #14 ready: "Quiet Luxury refresh" — awaiting your approval</span>
            <span className="t-line"> </span>
            <span className="t-line t-dim">$ nwaap watch --repo ./brand-site --audience "energy drink fans"</span>
            <span className="t-line t-dim">————————————————————————————————</span>
            <span className="t-line"><span className="t-green-text">✓</span> Trend detected: FIFA World Cup peaking — your audience is all in</span>
            <span className="t-line t-accent">  → Electric blue palette, athlete urgency copy, "Match Day Pack" to hero...</span>
            <span className="t-line"><span className="t-green-text">✓</span> PR #15 ready: "World Cup drop" — awaiting your approval</span>
            <span className="t-line"> </span>
            <span className="t-line t-dim">Attention captured. Retention earned. Conversion follows.</span>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      <section className="zero-section">
        <div ref={ref("zero")} data-id="zero" style={fadeIn("zero")}>
          <p className="section-label">After setup</p>
          <h2 className="section-headline">
            One hour to configure.<br /><em>Zero hours after that. Ever.</em>
          </h2>
          <p className="section-body">
            Most brand tools demand constant attention — new campaigns, manual refreshes, briefs to write, designers to brief, approvals to chase. Nwaap runs the entire cycle on its own. You set it up once. Then it watches, builds, and delivers — while you focus on everything else.
          </p>
        </div>
        <div ref={ref("zerogrid")} data-id="zerogrid" style={fadeIn("zerogrid", 0.15)}>
          <div className="zero-grid">
            <div className="zero-item">
              <p className="zero-badge">Week 1</p>
              <p className="zero-num">01</p>
              <h3 className="zero-title">You connect your brand page and define your audience</h3>
              <p className="zero-desc">Link your repo, describe your customers. That's the full setup. One afternoon. No agency, no onboarding call, no 40-slide deck. Nwaap reads your current design, copy, and catalog — and it's ready.</p>
            </div>
            <div className="zero-item">
              <p className="zero-badge">Every week after</p>
              <p className="zero-num">02</p>
              <h3 className="zero-title">Nwaap watches, detects, builds — without being asked</h3>
              <p className="zero-desc">It monitors what your audience is into. When a trend spikes, it builds the update — palette, copy, product spotlight — automatically. No brief. No Slack message. No "can you just quickly update the hero?" at 11pm.</p>
            </div>
            <div className="zero-item">
              <p className="zero-badge">One click</p>
              <p className="zero-num">03</p>
              <h3 className="zero-title">You approve. Your brand page goes live. Done.</h3>
              <p className="zero-desc">Every update arrives as a pull request. You review it in thirty seconds, merge it, and your customers land on a page that feels like it was made for this exact moment. That's the only thing Nwaap ever asks of you.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="alive-section" style={{ padding: "120px 48px" }}>
        <div ref={ref("cta")} data-id="cta" style={{ ...fadeIn("cta"), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 className="alive-headline" style={{ fontSize: "clamp(44px,6vw,82px)" }}>
            Your customers are living in the moment.<br /><em>Your brand should too.</em>
          </h2>
          <p style={{ color: "rgba(250,249,247,0.32)", fontSize: "14px", fontWeight: 300, marginTop: "20px", maxWidth: "420px", textAlign: "center", lineHeight: 1.7 }}>
            Join the waitlist. Tell us your brand. Lock in founder pricing before we launch.
          </p>
          {!submitted ? (
            <div className="waitlist-form" style={{ marginTop: "36px" }}>
              <input className="waitlist-input" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ background: "rgba(255,255,255,0.06)", color: "#faf9f7", borderColor: "rgba(255,255,255,0.15)" }} />
              <Link href="/waitlist"><button className="waitlist-btn" style={{ background: "#faf9f7", color: "#1a1a18" }}>Join waitlist →</button></Link>
            </div>
          ) : (
            <p style={{ color: "rgba(250,249,247,0.5)", marginTop: "48px", fontSize: "14px" }}>You're in. You'll hear from us before anyone else does.</p>
          )}
          <p style={{ color: "rgba(250,249,247,0.2)", fontSize: "12px", marginTop: "16px" }}>2,400+ founders waiting · Free to join · No credit card required</p>
        </div>
      </div>

      <footer className="footer">
        <span className="footer-logo">Nwaap</span>
        <span className="footer-note">© 2025 Nwaap. Your brand, always in the moment.</span>
      </footer>
    </>
  );
}