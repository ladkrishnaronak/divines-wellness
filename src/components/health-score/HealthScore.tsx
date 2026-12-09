"use client";

// My Health Score — Final flow (copy of Option 2 prototype, 30 Nov 2026), English + Hindi.
// Screens: intro → 10 statements (0–10) → details (name + email required, WhatsApp optional) → result.
// Language: follows the site's own English / हिन्दी bar (LanguageToggle in the layout) via useLang().
// The site Header (hamburger menu, Enroll) and language bar come from src/app/layout.tsx.
// On "Reveal my score" the answers go to the Supabase function "health-score", which saves them,
// adds a Google Sheet row and emails the result (see submitScore).

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/i18n/LanguageProvider";
import s from "./HealthScore.module.css";
import { I18N, BAND_META, bandIndex, plantSvg, type Strings } from "./content";

type Step = "intro" | "question" | "details" | "result";
// Program enquiries on WhatsApp (same number as the Enroll page). Change here at client handover if needed.
const WA_NUMBER = "917016100775";
// Enroll page with the 1:1 Consultation already selected.
const CONSULT_URL = "/enroll#program=consult";

type User = { name: string; whatsapp: string; email: string };
type SendState = "sending" | "sent" | "saved" | "error";

const HS_ENDPOINT = "https://bzcjglymgkaqqyomxdah.supabase.co/functions/v1/health-score";

async function submitScore(u: User, answers: number[], language: string): Promise<SendState> {
  try {
    const res = await fetch(HS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: u.name, email: u.email, whatsapp: u.whatsapp || undefined, language, answers, consent: true }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) return "error";
    return data.emailed ? "sent" : "saved";
  } catch {
    return "error";
  }
}

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M11 4.5L6.5 9L11 13.5" stroke="#1A140F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Plant({ t, n, newest = -1, blooms = 0, zoom = false }: { t: Strings; n: number; newest?: number; blooms?: number; zoom?: boolean }) {
  // Static SVG string built from numbers and our own label text only.
  let svg = plantSvg(n, newest, blooms, t.plantAria(n, blooms));
  if (zoom) {
    // Question screen: crop the empty sky above the plant so it fills its circle, zooming out as it grows.
    // The crop is a square centred on the plant, big enough that the whole plant and its ground
    // shadow (ellipse 90–230 × 203–213) sit inside the circle.
    const top = (n ? 168 - 8 - (n - 1) * 13 - 14 : 154) - 12;
    const cy = (top + 213) / 2;
    const r = Math.max(Math.hypot(70, 213 - cy), cy - top) * 1.08;
    svg = svg.replace('viewBox="40 0 240 214"', `viewBox="${(160 - r).toFixed(1)} ${(cy - r).toFixed(1)} ${(2 * r).toFixed(1)} ${(2 * r).toFixed(1)}"`).replace("xMidYMax meet", "xMidYMid meet");
  }
  return <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function HealthScore() {
  const { lang } = useLang();
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));
  const [i, setI] = useState(0);
  const [newest, setNewest] = useState(-1);
  const [user, setUser] = useState<User>({ name: "", whatsapp: "", email: "" });
  const [send, setSend] = useState<SendState>("sending");
  const topRef = useRef<HTMLDivElement>(null);
  const t = I18N[lang];

  // Height left under the site header + language bar, so a statement screen fits without scrolling.
  useEffect(() => {
    const el = topRef.current;
    if (!el) return;
    const fit = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty("--hs-avail", `${Math.max(480, window.innerHeight - top)}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Focus mode: while answering (statements + details), the site header hides the
  // hamburger menu and Enroll button so people don't leave mid-assessment by accident.
  useEffect(() => {
    const focus = step === "question" || step === "details";
    if (focus) document.body.dataset.focus = "assessment"; else delete document.body.dataset.focus;
    return () => { delete document.body.dataset.focus; };
  }, [step]);

  const go = (next: Step) => {
    setStep(next);
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
  };

  const answered = answers.filter((a) => a !== null).length;

  function choose(value: number) {
    const first = answers[i] === null;
    const nextAnswers = [...answers];
    nextAnswers[i] = value;
    setAnswers(nextAnswers);
    window.setTimeout(() => {
      if (i === 9) { go("details"); return; }
      setNewest(first ? nextAnswers.filter((a) => a !== null).length - 1 : -1);
      setI(i + 1);
    }, 300);
  }

  function back() {
    setNewest(-1);
    if (i === 0) go("intro"); else setI(i - 1);
  }

  return (
    <div className={cx(s.root, lang === "hi" && s.hi)} ref={topRef} lang={lang}>
      <div className={cx(s.app, step === "question" && s.white, step === "question" && s.fitScreen)}>
        <div key={step + i} className={s.fade} style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
          {step === "intro" && (
            <>
              <div className={s.intro}>
                <p className={s.overline}>{t.overline}</p>
                <h1 className={s.h1}>{t.h1}</h1>
                <span className={s.facts}>{t.facts}</span>
                <div className={s.stageWrap}>
                  <div className={cx(s.stagecard, s.cream, s.introStage)}>
                    <Plant t={t} n={0} />
                    <span className={s.caption}>{t.caption}</span>
                  </div>
                </div>
                <p className={s.body}>{t.introBody}</p>
                {/* Scale anchors: what 0 and 10 mean, shown before the first statement */}
                <div className={s.scaleKey} aria-label={t.rateH}>
                  <p className={s.overline}>{t.rateH}</p>
                  <div className={s.keyRow}><span className={s.keyBox} aria-hidden="true">0</span><span className={s.body}><span className={s.srOnly}>0: </span>{t.rate0}</span></div>
                  <div className={s.keyRow}><span className={s.keyBox} aria-hidden="true">10</span><span className={s.body}><span className={s.srOnly}>10: </span>{t.rate10}</span></div>
                </div>
              </div>
              <div className={s.actions}>
                <button className={cx(s.btn, s.hug)} onClick={() => { setI(0); setNewest(-1); go("question"); }}>{t.start}</button>
                <p className={cx(s.labelS, s.center)}>{t.disclaimerShort}</p>
              </div>
            </>
          )}

          {step === "question" && (
            <section className={s.q} aria-labelledby="hs-statement">
              <div className={s.backrow}>
                <button className={s.backlink} onClick={back}><BackIcon />{t.goBack}</button>
              </div>
              <div className={s.cathead}>{t.QS[i][0]}</div>
              <div className={s.pstage}>
                <div className={s.prog} role="progressbar" aria-valuemin={0} aria-valuemax={10} aria-valuenow={i + 1} aria-label={t.stmtOf(i + 1)}>
                  {t.QS.map((_, k) => (
                    <i key={k} className={k < i || (k === i && answers[i] !== null) ? s.done : k === i ? s.cur : undefined} />
                  ))}
                </div>
                <div className={cx(s.stagecard, s.ringStage)}><span className={s.plantRing}><Plant t={t} n={answered} newest={newest} zoom /></span></div>
              </div>
              <div className={s.qbody}>
                <p className={s.stmt} id="hs-statement">{t.QS[i][1]}</p>
                <div className={s.boxes} role="radiogroup" aria-labelledby="hs-statement">
                  {Array.from({ length: 11 }, (_, n) => (
                    <button key={n} role="radio" aria-checked={answers[i] === n} className={cx(s.box, answers[i] === n && s.on)} onClick={() => choose(n)}>
                      {n}
                    </button>
                  ))}
                </div>
                <p className={s.guide}>{t.guideQ}</p>
              </div>
            </section>
          )}

          {step === "details" && (
            <Details
              t={t}
              user={user}
              onBack={() => { setI(9); setNewest(-1); go("question"); }}
              onSubmit={(u) => {
                setUser(u);
                setSend("sending");
                go("result");
                submitScore(u, answers as number[], lang).then(setSend);
              }}
            />
          )}

          {step === "result" && (
            <Result
              t={t}
              answers={answers as number[]}
              user={user}
              send={send}
              onRetake={() => { setAnswers(Array(10).fill(null)); setI(0); go("intro"); }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Details({ t, user, onBack, onSubmit }: { t: Strings; user: User; onBack: () => void; onSubmit: (u: User) => void }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [whatsapp, setWhatsapp] = useState(user.whatsapp);
  const [consent, setConsent] = useState(true);
  const [errs, setErrs] = useState<{ name?: string; email?: string; whatsapp?: string; consent?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const waRef = useRef<HTMLInputElement>(null);

  function onSubmitDetails(e: FormEvent) {
    e.preventDefault();
    const nm = name.trim(), em = email.trim(), wa = whatsapp.trim();
    const nmOk = nm.length > 0;
    const emOk = /^\S+@\S+\.\S+$/.test(em);
    const waOk = !wa || wa.replace(/\D/g, "").length >= 10;
    setErrs({
      name: nmOk ? undefined : t.eName,
      email: emOk ? undefined : em ? t.eEmailBad : t.eEmailEmpty,
      whatsapp: waOk ? undefined : t.eWa,
      consent: consent ? undefined : t.eConsent,
    });
    if (!nmOk) { nameRef.current?.focus(); return; }
    if (!emOk) { emailRef.current?.focus(); return; }
    if (!waOk) { waRef.current?.focus(); return; }
    if (!consent) return;
    // Saving + result email happen in submitScore (the email stays in English; Hindi adds "Preferred language: Hindi").
    onSubmit({ name: nm, email: em, whatsapp: wa });
  }

  return (
    <>
      <div className={s.navrow}>
        <button className={cx(s.backlink, s.boxed)} onClick={onBack}><BackIcon />{t.review}</button>
      </div>
      <div className={s.stagePad}>
        <div className={cx(s.stagecard, s.cream)} style={{ height: 184 }}>
          <span className={s.chip}>{t.ready}</span>
          <Plant t={t} n={10} />
        </div>
      </div>
      <form className={s.content} onSubmit={onSubmitDetails} noValidate>
        <p className={s.overline}>{t.allAnswered}</p>
        <h2 className={s.h2}>{t.where}</h2>
        <p className={s.guide}>{t.required}</p>

        <div className={s.field}>
          <label htmlFor="hs-name">{t.nameL}</label>
          <input id="hs-name" ref={nameRef} autoComplete="name" required placeholder={t.nameP}
            value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errs.name} aria-describedby="hs-name-err" />
          {errs.name && <p className={s.err} id="hs-name-err">{errs.name}</p>}
        </div>

        <div className={s.field}>
          <label htmlFor="hs-email">{t.emailL}</label>
          <input id="hs-email" ref={emailRef} type="email" inputMode="email" autoComplete="email" required
            placeholder={t.emailP} value={email} onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errs.email} aria-describedby="hs-email-err" />
          {errs.email && <p className={s.err} id="hs-email-err">{errs.email}</p>}
        </div>

        <div className={s.field}>
          <label htmlFor="hs-wa">{t.waL} <span className={s.optTag}>{t.optional}</span></label>
          <input id="hs-wa" ref={waRef} type="tel" inputMode="tel" autoComplete="tel" placeholder={t.waP}
            value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)}
            aria-invalid={!!errs.whatsapp} aria-describedby="hs-wa-hint hs-wa-err" />
          <p className={s.hint} id="hs-wa-hint">{t.waHint}</p>
          {errs.whatsapp && <p className={s.err} id="hs-wa-err">{errs.whatsapp}</p>}
        </div>

        <label className={cx(s.consent, s.labelS)}>
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          {t.consent}
        </label>
        {errs.consent && <p className={s.err}>{errs.consent}</p>}

        <button className={s.btn} type="submit">{t.reveal}</button>
      </form>
    </>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
  );
}

function Result({ t, answers, user, send, onRetake }: { t: Strings; answers: number[]; user: User; send: SendState; onRetake: () => void }) {
  const total = answers.reduce((a, b) => a + b, 0);
  const bi = bandIndex(total);
  const meta = BAND_META[bi];
  const band = t.BANDS[bi];
  const first = user.name.split(" ")[0];
  const low = new Set(
    answers.map((v, k) => [v, k] as const).sort((x, y) => x[0] - y[0] || x[1] - y[1]).slice(0, 3).filter(([v]) => v < 10).map(([, k]) => k),
  );
  const [shown, setShown] = useState(0);
  const [gateOpen, setGateOpen] = useState(false);
  const gateHead = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (gateOpen) gateHead.current?.focus(); }, [gateOpen]);
  const [bars, setBars] = useState(false);

  useEffect(() => {
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      setShown(Math.round(total * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const id = requestAnimationFrame(() => setBars(true));
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(id); };
  }, [total]);

  return (
    <div className={s.result}>
      <div className={s.stagePad}>
        <div className={cx(s.stagecard, s.cream, s.resultStage)}><Plant t={t} n={10} blooms={meta.blooms} /></div>
      </div>
      <div className={s.scoreBlk}>
        <p className={cx(s.overline, s.center)}>{t.yourScore(first)}</p>
        <div className={s.score}><strong>{shown}</strong><span>/ 100</span></div>
        <span className={s.pill}>{t.scoreLbl(meta.label)}</span>
        <h2 className={cx(s.h2, s.center)}>{band.title}</h2>
        <p className={cx(s.body, s.center)}>{band.means}</p>
      </div>

      <div className={s.wrap}>
        <div className={s.ccard}>
          <p className={s.overline}>{t.areas}</p>
          {t.QS.map(([area], k) => (
            <div key={k} className={cx(s.area, low.has(k) && s.low)}>
              <div className={cx(s.areaTop, s.body)}>
                <span>{area}</span>
                {low.has(k) && <span className={s.tag}>{t.startHere}</span>}
                <span className={s.sp} />
                <span>{answers[k]}/10</span>
              </div>
              <div className={s.track}><div className={s.fill} style={{ width: bars ? `${answers[k] * 10}%` : 0 }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div className={s.wrap}>
        <div className={s.ccard}><h3 className={s.h3}>{t.todoH}</h3><p className={s.body}>{band.todo}</p></div>
      </div>
      <div className={s.wrap}>
        <div className={s.ccard}>
          <h3 className={s.h3}>{t.helpH}</h3>
          <p className={s.body}>{band.help}</p>
          <div className={s.services}>{t.services.map((x) => <span key={x}><Check />{x}</span>)}</div>
        </div>
      </div>
      <div className={s.wrap}>
        <div className={cx(s.ccard, s.next)}><h3 className={s.h3}>{t.nextStep}</h3><p className={s.body}>{band.step}</p></div>
      </div>

      <div className={s.resActions}>
        <p className={cx(s.sentBox, send === "sending" && s.sendWait, send === "error" && s.sendErr)} role="status">
          {send === "sent" && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6" /></svg>
          )}
          <span>{send === "sent" ? t.sent(user.email) : send === "saved" ? t.saved : send === "error" ? t.sendErr : t.sending}</span>
        </p>
        <a className={s.btn} href={CONSULT_URL} style={{ textDecoration: "none", display: "block" }}>{t.book}</a>
        {/* WhatsApp is offered after the two self-serve steps: tapping the button first opens a short
            "Before you message us" panel (book a 1:1 call / see program details), with WhatsApp below them. */}
        <button
          className={cx(s.btn, s.secondary)} type="button"
          aria-expanded={gateOpen} aria-controls="hs-wa-gate"
          onClick={() => setGateOpen((o) => !o)}
        >
          {t.wa}
        </button>
        {gateOpen && (
          <div className={s.gate} id="hs-wa-gate">
            <h3 className={s.h3} tabIndex={-1} ref={gateHead}>{t.gateH}</h3>
            <p className={s.body}>{t.gateP}</p>
            <a className={s.gateOpt} href={CONSULT_URL}>
              <span><b>{t.gate1T}</b><span>{t.gate1S}</span></span><span aria-hidden="true">→</span>
            </a>
            <Link className={s.gateOpt} href="/#program-details">
              <span><b>{t.gate2T}</b><span>{t.gate2S}</span></span><span aria-hidden="true">→</span>
            </Link>
            <div className={s.gateWa}>
              <p className={s.body}>{t.gateWaL}</p>
              {/* wa.me opens the WhatsApp app on iPhone and Android, or WhatsApp Web on desktop. */}
              <a
                className={cx(s.btn, s.secondary)}
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  `Hi, I just took the My Health Score assessment (my score: ${total}/100). I'd like to know more about the Divines Wellness Program.`,
                )}`}
                target="_blank" rel="noopener noreferrer"
                style={{ textDecoration: "none", display: "block", textAlign: "center" }}
              >
                {t.gateWa}
              </a>
            </div>
          </div>
        )}
        <button className={s.textLink} type="button" onClick={onRetake}>{t.retake}</button>
        <p className={s.labelS}>{t.disclaimer}</p>
      </div>
    </div>
  );
}
