"use client";
import { useState } from "react";

const QUESTIONS = [
    {
        id: "type",
        step: "01",
        question: "What are you building?",
        sub: "Help us understand what Nwaap will keep alive.",
        type: "single",
        options: [
            { label: "AI-powered app", icon: "◈" },
            { label: "Developer tool", icon: "◉" },
            { label: "SaaS product", icon: "◐" },
            { label: "Consumer app", icon: "◑" },
        ],
    },
    {
        id: "pain",
        step: "02",
        question: "What's your biggest maintenance headache?",
        sub: "The thing that wakes you up at 3am.",
        type: "multi",
        options: [
            { label: "New AI models dropping constantly", icon: "↯" },
            { label: "APIs changing without warning", icon: "⟳" },
            { label: "Landing page feeling stale", icon: "◌" },
            { label: "Missing trends my users care about", icon: "◎" },
            { label: "Feature advertising & copywriting", icon: "◈" },
        ],
    },
    {
        id: "update_freq",
        step: "03",
        question: "How often do you update your landing page?",
        sub: "Be honest. We won't judge.",
        type: "single",
        options: [
            { label: "When I remember to (months)", icon: "◔" },
            { label: "Every few weeks", icon: "◑" },
            { label: "I have a system for it", icon: "◕" },
            { label: "What's a landing page update?", icon: "○" },
        ],
    },
    {
        id: "stack",
        step: "04",
        question: "What's your setup?",
        sub: "So we can integrate Nwaap exactly where you work.",
        type: "multi",
        options: [
            { label: "GitHub", icon: "◈" },
            { label: "Vercel", icon: "◉" },
            { label: "Next.js", icon: "◐" },
            { label: "Cursor / AI editor", icon: "↯" },
        ],
    },
    {
        id: "team",
        step: "05",
        question: "How big is your team?",
        sub: "Nwaap is built for the ones doing it all.",
        type: "single",
        options: [
            { label: "Just me", icon: "○" },
            { label: "2–3 people", icon: "◑" },
            { label: "Small team (4–10)", icon: "◕" },
            { label: "Bigger", icon: "●" },
        ],
    },
    {
        id: "value",
        step: "06",
        question: "What would make Nwaap an instant yes?",
        sub: "The one thing we have to nail for you.",
        type: "single",
        options: [
            { label: "Landing page that converts better automatically", icon: "◎" },
            { label: "Never breaking when an API changes", icon: "◈" },
            { label: "New model support without me doing anything", icon: "↯" },
            { label: "All of it, honestly", icon: "●" },
        ],
    },
    {
        id: "pricing",
        step: "07",
        question: "What would you pay for this?",
        sub: "Per month. No right answer — this shapes how we price it.",
        type: "single",
        options: [
            { label: "Under $10/mo", icon: "○" },
            { label: "$10 – $25/mo", icon: "◑" },
            { label: "$25 – $50/mo", icon: "◕" },
            { label: "$50+/mo if it actually works", icon: "●" },
        ],
    },
    {
        id: "email",
        step: "08",
        question: "Last thing. Where do we reach you?",
        sub: "Early access, beta invites, and nothing else.",
        type: "email",
    },
];

const LEFT_COPY = [
    { headline: <>Help us build<br />the right <em>thing.</em></>, sub: "Your answers shape what Nwaap becomes. This takes 90 seconds." },
    { headline: <>Your pain is<br />our <em>roadmap.</em></>, sub: "The best products solve real, specific pain. Tell us yours." },
    { headline: <>Honesty<br />helps us <em>ship faster.</em></>, sub: "We know maintaining a landing page is the first thing that slips." },
    { headline: <>We meet you<br />where you <em>already work.</em></>, sub: "Nwaap should fit into your workflow, not replace it." },
    { headline: <>Built for<br />the ones doing <em>it all.</em></>, sub: "Most of our early users are solo devs and tiny teams." },
    { headline: <>We want to<br />genuinely <em>earn it.</em></>, sub: "Tell us the one thing Nwaap has to nail for you." },
    { headline: <>You decide<br />what it's <em>worth.</em></>, sub: "Pricing built around real people, not made-up tiers." },
    { headline: <>Almost<br /><em>there.</em></>, sub: "Early access, beta invites, and nothing spammy. Ever." },
];

export default function WaitlistPage() {
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [otherText, setOtherText] = useState({});
    const [otherActive, setOtherActive] = useState({});
    const [email, setEmail] = useState("");
    const [done, setDone] = useState(false);

    const q = QUESTIONS[current];
    const progress = (current / QUESTIONS.length) * 100;

    const toggleOther = () => {
        const nowActive = !otherActive[q.id];
        setOtherActive((o) => ({ ...o, [q.id]: nowActive }));
        if (!nowActive) {
            setOtherText((t) => ({ ...t, [q.id]: "" }));
            if (q.type === "single") {
                const cur = answers[q.id] || [];
                if (cur.length === 1 && cur[0]?.startsWith("__other__")) {
                    setAnswers((a) => ({ ...a, [q.id]: [] }));
                }
            } else {
                setAnswers((a) => ({
                    ...a,
                    [q.id]: (a[q.id] || []).filter((x) => !x.startsWith("__other__")),
                }));
            }
        }
    };

    const select = (val) => {
        const prev = answers[q.id] || [];
        if (q.type === "single") {
            setAnswers((a) => ({ ...a, [q.id]: [val] }));
            setOtherActive((o) => ({ ...o, [q.id]: false }));
        } else {
            if (prev.includes(val)) {
                setAnswers((a) => ({ ...a, [q.id]: prev.filter((x) => x !== val) }));
            } else {
                setAnswers((a) => ({ ...a, [q.id]: [...prev, val] }));
            }
        }
    };

    const handleOtherType = (val) => {
        setOtherText((t) => ({ ...t, [q.id]: val }));
        const key = `__other__${val}`;
        if (q.type === "single") {
            setAnswers((a) => ({ ...a, [q.id]: [key] }));
        } else {
            const prev = (answers[q.id] || []).filter((x) => !x.startsWith("__other__"));
            setAnswers((a) => ({ ...a, [q.id]: val.trim() ? [...prev, key] : prev }));
        }
    };

    const isSelected = (val) => (answers[q.id] || []).includes(val);

    const hasValidAnswer = () => {
        if (q.type === "email") return email.includes("@");
        const sel = answers[q.id] || [];
        const hasRegular = sel.some((x) => !x.startsWith("__other__"));
        const hasOther = otherActive[q.id] && (otherText[q.id] || "").trim().length > 0;
        return hasRegular || hasOther;
    };

    const next = () => {
        if (!hasValidAnswer()) return;
        if (current === QUESTIONS.length - 1) setDone(true);
        else setCurrent((c) => c + 1);
    };

    const back = () => { if (current > 0) setCurrent((c) => c - 1); };

    const displayAnswers = (id) =>
        (answers[id] || []).map((a) =>
            a.startsWith("__other__") ? a.replace("__other__", "") : a
        );

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; background: #faf9f7; color: #1a1a18; font-family: 'DM Sans', sans-serif; }

        .layout { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }

        .left {
          background: #1a1a18; padding: 56px 64px;
          display: flex; flex-direction: column; justify-content: space-between;
          position: sticky; top: 0; height: 100vh;
        }
        .left-logo {
          font-family: 'Cormorant Garamond', serif; font-size: 22px;
          font-weight: 400; letter-spacing: 0.06em; color: rgba(250,249,247,0.9);
          text-decoration: none;
        }
        .left-center { flex: 1; display: flex; flex-direction: column; justify-content: center; }
        .left-step {
          font-size: 11px; font-weight: 500; letter-spacing: 0.2em;
          text-transform: uppercase; color: rgba(250,249,247,0.25); margin-bottom: 20px;
        }
        .left-headline {
          font-family: 'Cormorant Garamond', serif; font-size: clamp(34px, 3.8vw, 52px);
          font-weight: 300; line-height: 1.1; letter-spacing: -0.015em; color: #faf9f7;
        }
        .left-headline em { font-style: italic; color: rgba(250,249,247,0.28); }
        .left-sub {
          font-size: 13px; font-weight: 300; line-height: 1.8;
          color: rgba(250,249,247,0.32); margin-top: 18px; max-width: 320px;
        }
        .progress-track {
          width: 100%; height: 1px; background: rgba(250,249,247,0.1);
          border-radius: 2px; overflow: hidden;
        }
        .progress-fill {
          height: 100%; background: rgba(250,249,247,0.45);
          border-radius: 2px; transition: width 0.5s ease;
        }
        .progress-label {
          font-size: 11px; font-weight: 300; letter-spacing: 0.1em;
          color: rgba(250,249,247,0.18); margin-top: 10px;
        }

        .right {
          padding: 56px 64px; display: flex; flex-direction: column;
          justify-content: center; min-height: 100vh; overflow-y: auto;
        }
        .q-block { animation: slideIn 0.42s cubic-bezier(0.16,1,0.3,1) both; }

        .q-label {
          font-size: 11px; font-weight: 500; letter-spacing: 0.18em;
          text-transform: uppercase; color: rgba(26,26,24,0.28); margin-bottom: 14px;
        }
        .q-title {
          font-family: 'Cormorant Garamond', serif; font-size: clamp(26px,3.2vw,42px);
          font-weight: 300; line-height: 1.15; letter-spacing: -0.01em;
          color: #1a1a18; margin-bottom: 8px;
        }
        .q-sub {
          font-size: 13px; font-weight: 300; color: rgba(26,26,24,0.38);
          margin-bottom: 32px; line-height: 1.6;
        }
        .multi-hint {
          font-size: 11px; font-weight: 300; letter-spacing: 0.08em;
          color: rgba(26,26,24,0.28); margin-bottom: 12px;
        }

        .options { display: flex; flex-direction: column; gap: 7px; }

        .option {
          display: flex; align-items: center; gap: 14px;
          padding: 15px 20px; border: 1px solid rgba(26,26,24,0.1);
          border-radius: 12px; background: #fff; cursor: pointer;
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
          user-select: none;
        }
        .option:hover { border-color: rgba(26,26,24,0.28); transform: translateX(3px); }
        .option.selected { border-color: #1a1a18; background: #1a1a18; }
        .option-icon {
          font-size: 14px; color: rgba(26,26,24,0.28); width: 20px;
          text-align: center; flex-shrink: 0; transition: color 0.2s;
        }
        .option.selected .option-icon { color: rgba(250,249,247,0.35); }
        .option-label { font-size: 13px; font-weight: 400; color: #1a1a18; transition: color 0.2s; }
        .option.selected .option-label { color: #faf9f7; }

        .other-toggle {
          display: flex; align-items: center; gap: 14px;
          padding: 13px 20px; border: 1px dashed rgba(26,26,24,0.15);
          border-radius: 12px; background: transparent; cursor: pointer;
          transition: border-color 0.2s, background 0.2s; user-select: none;
        }
        .other-toggle:hover { border-color: rgba(26,26,24,0.3); background: rgba(26,26,24,0.02); }
        .other-toggle.active { border-style: solid; border-color: rgba(26,26,24,0.35); background: #fff; }
        .other-icon { font-size: 14px; color: rgba(26,26,24,0.25); width: 20px; text-align: center; flex-shrink: 0; }
        .other-label { font-size: 13px; font-weight: 300; color: rgba(26,26,24,0.38); }

        .other-input-wrap {
          padding: 0 2px;
          animation: slideIn 0.28s cubic-bezier(0.16,1,0.3,1) both;
        }
        .other-input {
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 300;
          padding: 13px 18px; border: 1px solid rgba(26,26,24,0.15); border-radius: 10px;
          background: #fff; color: #1a1a18; outline: none; width: 100%;
          transition: border-color 0.2s;
        }
        .other-input:focus { border-color: rgba(26,26,24,0.4); }
        .other-input::placeholder { color: rgba(26,26,24,0.28); }

        .email-input {
          font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 300;
          padding: 18px 22px; border: 1px solid rgba(26,26,24,0.15); border-radius: 12px;
          background: #fff; color: #1a1a18; outline: none; width: 100%;
          transition: border-color 0.2s;
        }
        .email-input:focus { border-color: rgba(26,26,24,0.5); }
        .email-input::placeholder { color: rgba(26,26,24,0.3); }

        .actions {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 28px;
        }
        .btn-back {
          font-size: 13px; font-weight: 400; color: rgba(26,26,24,0.32);
          background: none; border: none; cursor: pointer; padding: 0;
          transition: color 0.2s;
        }
        .btn-back:hover { color: #1a1a18; }
        .btn-back:disabled { opacity: 0; pointer-events: none; }
        .btn-next {
          font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
          letter-spacing: 0.04em; padding: 14px 32px; border-radius: 100px;
          background: #1a1a18; color: #faf9f7; border: none; cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }
        .btn-next:disabled { opacity: 0.2; cursor: not-allowed; }
        .btn-next:not(:disabled):hover { opacity: 0.8; transform: scale(0.97); }

        .done-screen {
          display: flex; flex-direction: column; align-items: flex-start; justify-content: center;
          animation: slideIn 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }
        .done-check {
          width: 52px; height: 52px; border-radius: 50%; background: #1a1a18;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; color: #faf9f7; margin-bottom: 32px;
        }
        .done-headline {
          font-family: 'Cormorant Garamond', serif; font-size: clamp(36px,4.5vw,58px);
          font-weight: 300; line-height: 1.1; letter-spacing: -0.015em;
          color: #1a1a18; margin-bottom: 16px;
        }
        .done-sub {
          font-size: 14px; font-weight: 300; line-height: 1.8;
          color: rgba(26,26,24,0.45); max-width: 400px;
        }
        .done-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 32px; }
        .done-tag {
          font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
          color: rgba(26,26,24,0.4); border: 1px solid rgba(26,26,24,0.12);
          border-radius: 100px; padding: 6px 14px;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(18px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .layout { grid-template-columns: 1fr; }
          .left { position: relative; height: auto; padding: 40px 28px; }
          .right { padding: 40px 28px; }
        }
      `}</style>

            <div className="layout">

                {/* LEFT */}
                <div className="left">
                    <a className="left-logo" href="/">Nwaap</a>
                    <div className="left-center">
                        {!done ? (
                            <>
                                <p className="left-step">Step {q.step} of {QUESTIONS.length.toString().padStart(2, "0")}</p>
                                <h2 className="left-headline" key={current}>{LEFT_COPY[current]?.headline}</h2>
                                <p className="left-sub">{LEFT_COPY[current]?.sub}</p>
                            </>
                        ) : (
                            <>
                                <p className="left-step">Done</p>
                                <h2 className="left-headline">Your app<br />is about to feel <em>alive.</em></h2>
                                <p className="left-sub">We'll use your answers to build Nwaap around what actually matters to you.</p>
                            </>
                        )}
                    </div>
                    <div>
                        <div className="progress-track">
                            <div className="progress-fill" style={{ width: done ? "100%" : `${progress}%` }} />
                        </div>
                        <p className="progress-label">
                            {done ? "Complete" : `${current} of ${QUESTIONS.length} answered`}
                        </p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="right">
                    {!done ? (
                        <div className="q-block" key={current}>
                            <p className="q-label">{q.step} / {QUESTIONS.length.toString().padStart(2, "0")}</p>
                            <h3 className="q-title">{q.question}</h3>
                            <p className="q-sub">{q.sub}</p>

                            {q.type === "multi" && <p className="multi-hint">Select all that apply</p>}

                            {(q.type === "single" || q.type === "multi") && (
                                <div className="options">
                                    {q.options.map((opt) => (
                                        <div
                                            key={opt.label}
                                            className={`option${isSelected(opt.label) ? " selected" : ""}`}
                                            onClick={() => select(opt.label)}
                                        >
                                            <span className="option-icon">{opt.icon}</span>
                                            <span className="option-label">{opt.label}</span>
                                        </div>
                                    ))}

                                    {/* OTHER TOGGLE */}
                                    <div
                                        className={`other-toggle${otherActive[q.id] ? " active" : ""}`}
                                        onClick={toggleOther}
                                    >
                                        <span className="other-icon">✎</span>
                                        <span className="other-label">
                                            {otherActive[q.id] ? "Cancel" : "Something else..."}
                                        </span>
                                    </div>

                                    {otherActive[q.id] && (
                                        <div className="other-input-wrap">
                                            <input
                                                className="other-input"
                                                type="text"
                                                placeholder="Type your answer..."
                                                value={otherText[q.id] || ""}
                                                onChange={(e) => handleOtherType(e.target.value)}
                                                autoFocus
                                                onKeyDown={(e) => e.key === "Enter" && hasValidAnswer() && next()}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            {q.type === "email" && (
                                <input
                                    className="email-input"
                                    type="email"
                                    placeholder="you@yourdomain.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && hasValidAnswer() && next()}
                                    autoFocus
                                />
                            )}

                            <div className="actions">
                                <button className="btn-back" onClick={back} disabled={current === 0}>← Back</button>
                                <button className="btn-next" onClick={next} disabled={!hasValidAnswer()}>
                                    {current === QUESTIONS.length - 1 ? "Join waitlist →" : "Continue →"}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="done-screen">
                            <div className="done-check">✓</div>
                            <h2 className="done-headline">You're on<br />the list.</h2>
                            <p className="done-sub">
                                We'll reach out to <strong>{email}</strong> when your early access is ready.
                                We're building Nwaap around answers exactly like yours.
                            </p>
                            {displayAnswers("pain").length > 0 && (
                                <div className="done-tags">
                                    {displayAnswers("pain").map((p) => (
                                        <span key={p} className="done-tag">{p}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}