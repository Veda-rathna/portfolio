import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { SectionEyebrow } from '../components/Reveal'
import { PROFILE } from '../data/profile'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [scope, setScope] = useState('Frontend / Full-Stack Web Development')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Freelance Inquiry] ${scope} — ${name || 'New Project'}`)
    const body = encodeURIComponent(
      `Hi Veda,\n\nName: ${name}\nReply Email: ${email}\nProject Area: ${scope}\n\nProject Details:\n${message}\n`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section className="pb-28 pt-32 sm:pt-36">
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
        <SectionEyebrow label="contact" />
        <h1 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
          Let&apos;s build something.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-bone-dim">
          Open to freelance frontend &amp; full-stack web development, self-hosted Docker/Linux
          deployments, Proxmox homelab management, and Python backend or AI projects.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Direct Channels */}
          <div className="space-y-6">
            <div className="rounded-xl border border-line bg-surface/55 p-6">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Direct Email
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-bone hover:text-ember"
                >
                  <Mail className="h-4 w-4 text-ember" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded border border-line bg-ink px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:text-bone"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface/55 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-sm text-bone-dim">
                <MapPin className="h-4 w-4 text-ember" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="border-t border-line/70 pt-4 space-y-2.5 font-mono text-xs">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-line/70 bg-ink px-3.5 py-2.5 text-bone-dim transition-colors hover:border-ember/50 hover:text-bone"
                >
                  <span>GitHub · Veda-rathna</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ember" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-line/70 bg-ink px-3.5 py-2.5 text-bone-dim transition-colors hover:border-ember/50 hover:text-bone"
                >
                  <span>LinkedIn · veda-rathna</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ember" />
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-line bg-surface/55 p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-field focus:border-ember focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-field focus:border-ember focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-scope"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Project focus
                </label>
                <select
                  id="contact-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone focus:border-ember focus:outline-none"
                >
                  <option>Frontend / Full-Stack Web Development</option>
                  <option>Hosting, Docker &amp; Homelab Management</option>
                  <option>Python Backend &amp; REST API</option>
                  <option>Applied AI / RAG / Automation</option>
                  <option>Existing App Maintenance &amp; Troubleshooting</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  What are you building?
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the workflow, problem, timeline, or existing stack..."
                  className="mt-2 w-full rounded-md border border-line bg-ink px-3.5 py-2.5 text-sm text-bone placeholder:text-field focus:border-ember focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ember/50 bg-ember/15 px-5 py-3 font-mono text-sm text-bone transition-colors hover:border-ember hover:bg-ember/25"
              >
                <Send className="h-4 w-4" />
                <span>Compose email draft</span>
              </button>

              {submitted && (
                <p className="font-mono text-xs text-emerald-400">
                  Your mail client should open with a pre-filled draft to {PROFILE.email}. You can
                  also copy the email directly on the left.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
