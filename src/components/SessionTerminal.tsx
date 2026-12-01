import { useEffect, useState } from 'react'
import { PROFILE } from '../data/profile'

function TraceView({
  traceIdx,
  total,
  onNext,
}: {
  traceIdx: number
  total: number
  onNext: () => void
}) {
  const [typedLen, setTypedLen] = useState(0)
  const current = PROFILE.sessionCommands[traceIdx]

  useEffect(() => {
    const cmdLen = current.cmd.length
    const typeTimer = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= cmdLen) {
          clearInterval(typeTimer)
          return prev
        }
        return prev + 1
      })
    }, 28)

    const cycleTimer = setTimeout(onNext, 5200)

    return () => {
      clearInterval(typeTimer)
      clearTimeout(cycleTimer)
    }
  }, [current.cmd.length, onNext])

  const doneTyping = typedLen >= current.cmd.length

  return (
    <button
      type="button"
      onClick={onNext}
      title="Click to cycle session trace"
      className="grain block w-full max-w-sm rounded-xl border border-line bg-surface/65 p-4 text-left font-mono text-[0.72rem] leading-relaxed shadow-panel backdrop-blur-sm transition-colors hover:border-muted/50"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#262b30]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#262b30]" />
          <span className="h-2.5 w-2.5 rounded-full bg-ember/70" />
          <span className="ml-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">
            session
          </span>
        </div>
        <span className="text-[0.62rem] text-field">
          {traceIdx + 1}/{total}
        </span>
      </div>

      <div className="space-y-0.5 overflow-hidden">
        <div className="min-h-[1.45em] truncate text-bone">
          <span>{current.cmd.slice(0, typedLen)}</span>
          <span className="ml-0.5 inline-block h-3 w-[0.55ch] animate-pulse bg-ember align-middle" />
        </div>
        {current.lines.map((line, i) => (
          <div
            key={line}
            className={`min-h-[1.45em] truncate transition-opacity duration-300 ${
              doneTyping ? 'opacity-100' : 'opacity-25'
            } text-muted`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            {line}
          </div>
        ))}
        <div
          className={`min-h-[1.45em] truncate pt-0.5 transition-opacity duration-300 ${
            doneTyping ? 'opacity-100' : 'opacity-0'
          } text-ember`}
          style={{ transitionDelay: '270ms' }}
        >
          {current.status}
        </div>
      </div>
    </button>
  )
}

export function SessionTerminal() {
  const [traceIdx, setTraceIdx] = useState(0)
  const total = PROFILE.sessionCommands.length

  return (
    <TraceView
      key={traceIdx}
      traceIdx={traceIdx}
      total={total}
      onNext={() => setTraceIdx((prev) => (prev + 1) % total)}
    />
  )
}
