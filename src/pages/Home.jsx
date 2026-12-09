import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/* ------------------------------------------------------------------ */
/* Small local components                                             */
/* ------------------------------------------------------------------ */

const SectionLabel = ({ num, children }) => (
  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 mb-6">
    {num} / {children}
  </p>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
    <path d="M3 8h9M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const HandUnderline = () => (
  <svg
    className="absolute left-0 -bottom-2 w-full h-3 text-accent pointer-events-none"
    viewBox="0 0 200 12"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M2 8 C40 2, 80 10, 120 5 S180 2, 198 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

/* ------------------------------------------------------------------ */
/* Match-score ring (IntersectionObserver-animated)                   */
/* ------------------------------------------------------------------ */

const ScoreRing = ({ value = 82 }) => {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const r = 42
  const c = 2 * Math.PI * r

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative w-[110px] h-[110px] shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(20,19,15,0.08)" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="currentColor"
          className="text-accent transition-[stroke-dashoffset] duration-[1400ms] ease-out motion-reduce:transition-none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={shown ? c - (c * value) / 100 : c}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl leading-none text-ink">{value}%</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/60 mt-1">match</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

const MatchMockup = () => (
  <div className="relative">
    {/* Floating tag — angled */}
    <div className="absolute -top-4 -left-4 z-20 bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1.5 rotate-[-3deg] shadow-md">
      Live check
    </div>

    <div className="relative bg-white border border-ink/10 rounded-md shadow-[0_24px_60px_-30px_rgba(20,19,15,0.35)] p-6 sm:p-7">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-ink/10">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 mb-1.5">
            Resume ↔ JD
          </p>
          <h3 className="font-display text-lg leading-tight text-ink truncate">
            Senior Front-End Engineer
          </h3>
          <p className="text-xs text-ink/60 mt-1 truncate">Stripe · Remote · Full-time</p>
        </div>
        <ScoreRing value={82} />
      </div>

      {/* Matched */}
      <div className="mt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 mb-2">
          Matched · 3
        </p>
        <ul className="space-y-2">
          {['React & TypeScript', 'Design systems', 'Accessibility (WCAG AA)'].map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm text-ink/80">
              <span className="w-4 h-4 rounded-full bg-emerald-600/10 text-emerald-700 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
                  <path d="M2 6.2 4.6 8.8 10 3.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Missing */}
      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 mb-2">
          Missing · 2
        </p>
        <ul className="space-y-2">
          {['GraphQL federation', 'Performance profiling'].map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm text-ink/80">
              <span className="w-4 h-4 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
                  <path d="M3 3l6 6M9 3l-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer note */}
      <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between text-xs">
        <span className="text-ink/60">Keywords from the job post</span>
        <span className="font-medium text-ink">See the gaps →</span>
      </div>
    </div>
  </div>
)

const Hero = () => (
  <section className="relative overflow-x-clip">
    {/* Ambient warm glow behind hero */}
    <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(255,90,31,0.10),transparent_70%)] blur-2xl" aria-hidden="true" />

    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

        {/* Left: headline */}
        <div className="lg:col-span-7 motion-safe:animate-[fadeUp_.7s_ease-out_both]">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 mb-6">
            HireAI — job search, resume match, interview prep
          </p>

          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
            Paste your resume.<br />
            See exactly what a{' '}
            <span className="relative inline-block">
              job wants
              <HandUnderline />
            </span>{' '}
            that you're missing.
          </h1>

          <p className="mt-8 text-lg text-ink/70 max-w-xl leading-relaxed">
            Compare your resume against a live listing, get a match score, and practice the questions that listing will ask. All in one place.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/ai-match"
              className="group inline-flex items-center gap-2 bg-ink text-paper px-6 min-h-[48px] rounded-md text-sm font-medium hover:bg-accent transition-colors"
            >
              Analyze my resume
              <ArrowIcon />
            </Link>
            <Link
              to="/jobs"
              className="group inline-flex items-center gap-2 px-5 min-h-[48px] rounded-md text-sm font-medium text-ink border border-ink/15 hover:border-ink/40 transition-colors"
            >
              Browse live jobs
              <ArrowIcon />
            </Link>
          </div>
        </div>

        {/* Right: mockup */}
        <div className="lg:col-span-5 relative motion-safe:animate-[fadeUp_.9s_ease-out_both]">
          <MatchMockup />
        </div>
      </div>
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Trust strip                                                        */
/* ------------------------------------------------------------------ */

const TrustStrip = () => (
  <section className="border-y border-ink/10">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
      {[
        { k: 'Live listings', v: 'via Adzuna' },
        { k: 'Role-specific', v: 'interview sets' },
        { k: 'Resume ↔ JD', v: 'keyword match' },
      ].map((s) => (
        <div key={s.k} className="flex items-baseline gap-3">
          <span className="font-display text-xl sm:text-2xl text-ink leading-none">{s.k}</span>
          <span className="text-sm text-ink/60">{s.v}</span>
        </div>
      ))}
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Bento features                                                     */
/* ------------------------------------------------------------------ */

const Bento = () => (
  <section className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
    <div className="max-w-2xl mb-14">
      <SectionLabel num="01">What it does</SectionLabel>
      <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-[-0.02em] text-ink">
        Four tools, one loop: search, match, practice, save.
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">

      {/* Large tile — live listings */}
      <Link
        to="/jobs"
        className="group md:col-span-4 bg-white border border-ink/10 rounded-[24px] p-6 sm:p-8 hover:-translate-y-0.5 hover:border-ink/25 transition-all"
      >
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
            Example results
          </p>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-ink leading-tight mb-6">
          Real jobs, pulled fresh from Adzuna.
        </h3>
        <ul className="space-y-2.5">
          {[
            { t: 'Senior Front-End Engineer', c: 'Stripe · Remote' },
            { t: 'Product Designer', c: 'Linear · New York' },
            { t: 'Full-Stack Developer', c: 'Vercel · Remote' },
          ].map((j) => (
            <li key={j.t} className="flex items-center justify-between gap-4 px-4 py-3 rounded-md bg-paper border border-ink/10">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{j.t}</p>
                <p className="text-xs text-ink/55 truncate">{j.c}</p>
              </div>
              <span className="text-ink/40 group-hover:text-accent transition-colors">
                <ArrowIcon />
              </span>
            </li>
          ))}
        </ul>
      </Link>

      {/* Tall tile — interview */}
      <Link
        to="/interview-prep"
        className="group md:col-span-2 md:row-span-2 bg-ink text-paper rounded-[4px] p-6 sm:p-8 hover:-translate-y-0.5 transition-all flex flex-col"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50 mb-6">
          Interview prep
        </p>
        <h3 className="font-display text-2xl sm:text-3xl leading-tight mb-6">
          What they'll ask. And what a strong answer sounds like.
        </h3>
        <div className="mt-auto space-y-3">
          <div className="border-l-2 border-accent pl-3">
            <p className="text-sm text-paper/90 leading-relaxed">
              "Walk me through a trade-off you made on a design system."
            </p>
          </div>
          <div className="pl-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/40 mb-1">
              Feedback
            </p>
            <p className="text-xs text-paper/70 leading-relaxed">
              Strong — named the trade-off, mentioned the constraint, and closed with the outcome.
            </p>
          </div>
        </div>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-paper/80 group-hover:text-accent transition-colors">
          Practice now <ArrowIcon />
        </span>
      </Link>

      {/* Wide tile — resume score */}
      <Link
        to="/ai-match"
        className="group md:col-span-4 bg-accent/5 border border-ink/10 rounded-md p-6 sm:p-8 hover:-translate-y-0.5 hover:border-ink/25 transition-all"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 mb-6">
          Resume match
        </p>
        <h3 className="font-display text-2xl text-ink leading-tight mb-6">
          Your resume, scored against the job.
        </h3>
        <div className="space-y-3">
          {[
            { k: 'Keyword coverage', v: 84 },
            { k: 'Experience alignment', v: 78 },
            { k: 'ATS readability', v: 91 },
          ].map((row) => (
            <div key={row.k}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-ink/70">{row.k}</span>
                <span className="font-mono text-ink">{row.v}</span>
              </div>
              <div className="h-1.5 bg-ink/10 rounded-full overflow-hidden">
                <div className="h-full bg-ink rounded-full" style={{ width: `${row.v}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Link>

      {/* Small tile — saved jobs */}
      <Link
        to="/dashboard"
        className="group md:col-span-2 bg-white border border-ink/10 rounded-[24px] p-6 sm:p-8 hover:-translate-y-0.5 hover:border-ink/25 transition-all flex flex-col"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 mb-6">
          Saved
        </p>
        <p className="font-display text-3xl text-ink leading-tight">Keep the roles you like.</p>
        <p className="text-sm text-ink/60 mt-2 mb-6">Save jobs and come back to them from your dashboard.</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm text-ink group-hover:text-accent transition-colors">
          Open dashboard <ArrowIcon />
        </span>
      </Link>

    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Steps                                                              */
/* ------------------------------------------------------------------ */

const Steps = () => (
  <section className="border-t border-ink/10">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <div className="max-w-2xl mb-16">
        <SectionLabel num="02">How it works</SectionLabel>
        <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-[-0.02em] text-ink">
          Three steps. From search to interview.
        </h2>
      </div>

      <ol className="relative space-y-14 sm:space-y-16 before:content-[''] before:absolute before:left-[18px] sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-ink/15">
        {[
          {
            n: '01',
            t: 'Search',
            d: 'Find live roles by keyword and location. Results come from Adzuna — not scraped, not stale.',
            link: '/jobs',
            linkText: 'Search live roles',
          },
          {
            n: '02',
            t: 'Match',
            d: 'Paste a job description. HireAI reads both and shows the overlap — matched skills, missing skills, and a score.',
            link: '/ai-match',
            linkText: 'Run a match',
          },
          {
            n: '03',
            t: 'Prepare',
            d: 'Get role-specific questions with AI feedback on your answers, so the real interview isn\'t the first try.',
            link: '/interview-prep',
            linkText: 'Practice questions',
          },
        ].map((s) => (
          <li key={s.n} className="relative pl-14 sm:pl-20">
            <span className="absolute left-0 top-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-paper border border-ink/15 flex items-center justify-center font-display text-sm sm:text-base text-ink">
              {s.n}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-ink leading-tight">{s.t}</h3>
            <p className="mt-2 text-base text-ink/70 max-w-xl leading-relaxed">{s.d}</p>
            <Link
              to={s.link}
              className="group inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-ink hover:text-accent transition-colors"
            >
              {s.linkText} <ArrowIcon />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Statement                                                          */
/* ------------------------------------------------------------------ */

const Statement = () => (
  <section className="bg-ink text-paper">
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <p className="max-w-4xl font-display text-3xl sm:text-5xl leading-[1.1] tracking-[-0.01em]">
        Most job search tools help you <span className="text-accent">apply</span>. HireAI helps you understand why you might not get the callback — and fix it before you send.
      </p>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 pt-10 border-t border-paper/15">
        {[
          { t: 'No dashboards to learn.', d: 'You come back to jobs you saved and answers you practiced.' },
          { t: 'No fake scores.', d: 'Every match compares your actual resume to the actual listing.' },
          { t: 'Browse before you commit.', d: 'Look through live jobs first. Sign up when you want to match and practice.' },
        ].map((c) => (
          <div key={c.t}>
            <p className="font-display text-xl text-paper mb-2">{c.t}</p>
            <p className="text-sm text-paper/65 leading-relaxed">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/* ------------------------------------------------------------------ */
/* Final CTA                                                          */
/* ------------------------------------------------------------------ */

const FinalCTA = () => {
  const { user } = useAuth()
  return (
    <section className="relative bg-accent text-paper overflow-hidden">
      {/* Grain overlay */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-overlay" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70 mb-6">
            03 / Start
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[0.98] tracking-[-0.02em]">
            Your next role is already posted. Go check your fit.
          </h2>
          <p className="mt-6 text-base text-paper/80 max-w-xl leading-relaxed">
            Free to browse live jobs. Sign up to run a match and practice interviews.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="group inline-flex items-center gap-2 bg-paper text-ink px-6 min-h-[48px] rounded-md text-sm font-medium hover:bg-white transition-colors"
                >
                  Go to dashboard <ArrowIcon />
                </Link>
                <Link
                  to="/jobs"
                  className="group inline-flex items-center gap-2 text-paper text-sm font-medium hover:opacity-80 transition-opacity min-h-[48px]"
                >
                  Browse live jobs <ArrowIcon />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 bg-paper text-ink px-6 min-h-[48px] rounded-md text-sm font-medium hover:bg-white transition-colors"
                >
                  Get started free <ArrowIcon />
                </Link>
                <Link
                  to="/login"
                  className="group inline-flex items-center gap-2 text-paper text-sm font-medium hover:opacity-80 transition-opacity min-h-[48px]"
                >
                  Sign in <ArrowIcon />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const Home = () => {
  return (
    <div className="paper-grain min-h-screen bg-paper text-ink font-sans antialiased">
      <Hero />
      <TrustStrip />
      <Bento />
      <Steps />
      <Statement />
      <FinalCTA />
    </div>
  )
}

export default Home
