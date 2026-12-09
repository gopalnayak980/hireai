import React from 'react'
import { Link } from 'react-router-dom'

const linkClass = 'text-paper/70 hover:text-accent transition-colors duration-150'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Brand */}
          <div className="md:col-span-6">
            <Link to="/" className="inline-block font-display text-3xl sm:text-4xl tracking-tight focus:outline-none focus-visible:text-accent">
              Hire<span className="text-accent">AI</span>
            </Link>
            <p className="mt-5 max-w-sm text-base text-paper/70 leading-relaxed">
              Search live jobs, compare your resume with a role, and practice the questions that role will ask.
            </p>
          </div>

          {/* Product */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50 mb-5">
              Product
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/jobs" className={linkClass}>Live jobs</Link></li>
              <li><Link to="/ai-match" className={linkClass}>Resume match</Link></li>
              <li><Link to="/interview-prep" className={linkClass}>Interview prep</Link></li>
              <li><Link to="/applications" className={linkClass}>Applications</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50 mb-5">
              Account
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/login" className={linkClass}>Sign in</Link></li>
              <li><Link to="/register" className={linkClass}>Create account</Link></li>
              <li><Link to="/dashboard" className={linkClass}>Dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-paper/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-paper/50">
          <p>© {currentYear} HireAI. Designed and built by Gopal Kumar.</p>
          <a
            href="https://github.com/gopalnayak980/hireai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
