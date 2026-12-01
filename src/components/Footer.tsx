import { Link } from 'react-router-dom'
import { PROFILE } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div>
            <Link to="/" className="font-mono text-sm tracking-tight text-bone hover:text-white">
              veda <span className="text-ember">.</span> rathna
            </Link>
            <p className="mt-2 text-sm text-muted">
              {PROFILE.roleTitle}, {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted">
            <Link to="/projects" className="transition-colors hover:text-bone">
              Projects
            </Link>
            <Link to="/demos" className="transition-colors hover:text-bone">
              Demos
            </Link>
            <Link to="/services" className="transition-colors hover:text-bone">
              Services
            </Link>
            <Link to="/about" className="transition-colors hover:text-bone">
              About
            </Link>
            <Link to="/contact" className="transition-colors hover:text-bone">
              Contact
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ember"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ember"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-ember"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line/60 pt-6 font-mono text-xs text-field sm:flex-row">
          <span>© 2026 {PROFILE.fullName}</span>
          <span>Web Development · Hosting &amp; Homelab Infrastructure</span>
        </div>
      </div>
    </footer>
  )
}
