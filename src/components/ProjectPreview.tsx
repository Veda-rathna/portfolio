import type { ProjectItem } from '../data/projects'

export function ProjectPreview({ project }: { project: ProjectItem }) {
  switch (project.previewKind) {
    case 'invoiceguard':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>PIPELINE // INVOICEGUARD</span>
            <span className="rounded border border-ember/40 bg-ember/10 px-1.5 py-0.5 text-ember">
              LANGGRAPH
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { k: 'EXTRACT', v: 'Qwen3-VL' },
              { k: 'MATH CHECK', v: 'Deterministic' },
              { k: 'GATE', v: 'Human Review' },
            ].map((cell) => (
              <div key={cell.k} className="rounded border border-line bg-surface p-2">
                <div className="text-[0.56rem] text-field">{cell.k}</div>
                <div className="mt-1 truncate text-bone">{cell.v}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-line/70 pt-2 text-[0.62rem]">
            <span className="text-muted">PO match · duplicate guard</span>
            <span className="text-emerald-400">verified</span>
          </div>
        </div>
      )

    case 'aiops':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>OPS // CONTROL PLANE</span>
            <span className="text-emerald-400">● ALLOWLISTED</span>
          </div>
          <div className="space-y-1.5 rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone-dim">$ check_container_health --node pve-01</div>
            <div className="text-muted">read-only probe: cpu 14% · mem 62%</div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-ember">remediation: awaiting approval</span>
              <span className="rounded border border-ember/50 px-1.5 py-0.5 text-[0.58rem] text-bone">
                APPROVE
              </span>
            </div>
          </div>
          <div className="flex justify-between text-[0.6rem] text-field">
            <span>audit log: persistent</span>
            <span>post-check: enabled</span>
          </div>
        </div>
      )

    case 'automend':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>TELEMETRY // AUTOMEND</span>
            <span className="rounded border border-line px-1.5 py-0.5 text-bone-dim">AUTOGEN</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded border border-line bg-surface p-2">
              <div className="text-[0.56rem] text-field">SENSORS</div>
              <div className="mt-1 text-bone">psutil · GPUtil · WMI</div>
            </div>
            <div className="rounded border border-line bg-surface p-2">
              <div className="text-[0.56rem] text-field">FALLBACK</div>
              <div className="mt-1 text-ember">Local LLM + Rules</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-line/70 pt-2 text-[0.62rem] text-muted">
            <span>Classification: Repairable</span>
            <span className="text-bone-dim">DRF + React</span>
          </div>
        </div>
      )

    case 'priorauth':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>TRIAGE // POLICY ENGINE</span>
            <span className="text-ember">PGVECTOR</span>
          </div>
          <div className="space-y-1.5 rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="flex justify-between text-bone">
              <span>CPT / ICD-10 / HCPCS</span>
              <span className="text-emerald-400">matched</span>
            </div>
            <div className="text-muted">Jurisdiction &amp; effective-date rules active</div>
            <div className="text-ember">Exclusions override model output</div>
          </div>
          <div className="text-[0.6rem] text-field">Critic verification · human disposition</div>
        </div>
      )

    case 'mediquery':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>RAG // MEDIQUERY</span>
            <span className="text-bone-dim">LOCAL LLM</span>
          </div>
          <div className="space-y-1.5 rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">ChromaDB · all-MiniLM-L6-v2</div>
            <div className="text-muted">Record normalization + PII redaction</div>
          </div>
          <div className="flex justify-between text-[0.6rem] text-field">
            <span>RBAC enforced</span>
            <span>LM Studio</span>
          </div>
        </div>
      )

    case 'drugbot':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>DOCS // PRESCRIBING RAG</span>
            <span className="text-ember">CHROMA + FAISS</span>
          </div>
          <div className="rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">PDF Chunk → Semantic Index → Grounded Answer</div>
            <div className="mt-1 text-muted">Citation: leaflet.pdf · p. 14</div>
          </div>
          <div className="text-[0.6rem] text-field">FastAPI · React · Source-grounded</div>
        </div>
      )

    case 'aurora':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>DIGITAL TWIN // AURORA</span>
            <span className="text-emerald-400">WS STREAM</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[0.6rem]">
            <div className="rounded border border-line bg-surface p-2 text-bone">Energy</div>
            <div className="rounded border border-line bg-surface p-2 text-ember">Cooling</div>
            <div className="rounded border border-line bg-surface p-2 text-bone">Compute</div>
          </div>
          <div className="flex justify-between text-[0.6rem] text-field">
            <span>Physics twin + forecast</span>
            <span>Human-approved mode</span>
          </div>
        </div>
      )

    case 'paimana':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>RISK // PAIMANA AI</span>
            <span className="text-ember">SIH 2026</span>
          </div>
          <div className="space-y-1.5 rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="flex justify-between text-bone">
              <span>XGBoost + SHAP</span>
              <span className="text-bone-dim">Explainable</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink">
              <div className="h-full w-3/4 bg-ember" />
            </div>
            <div className="text-muted">Cost overrun &amp; schedule slippage forecast</div>
          </div>
          <div className="text-[0.6rem] text-field">FastAPI · React · Bedrock summaries</div>
        </div>
      )

    case 'mou':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>LIFECYCLE // MOU PLATFORM</span>
            <span className="text-bone-dim">DJANGO + CELERY</span>
          </div>
          <div className="space-y-1 rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">Clause Analysis &amp; Risk Scoring</div>
            <div className="text-muted">External e-sign links · expiry alerts</div>
          </div>
          <div className="text-[0.6rem] text-field">PostgreSQL · Redis · Transformers</div>
        </div>
      )

    case 'navidrome':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>MEDIA // FLAC PIPELINE</span>
            <span className="text-emerald-400">DOCKER</span>
          </div>
          <div className="rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">Queue → FLAC Verify → Tag → Navidrome</div>
            <div className="mt-1 text-muted">Persistent SQLite queue · retry/cancel</div>
          </div>
          <div className="text-[0.6rem] text-field">FastAPI · Subsonic API</div>
        </div>
      )

    case 'djpablo':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>AUDIO // DJ PABLO</span>
            <span className="text-ember">ASYNCIO</span>
          </div>
          <div className="rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">Spotify + YouTube · Lavalink Stream</div>
            <div className="mt-1 text-muted">Slash commands · per-guild EQ presets</div>
          </div>
          <div className="text-[0.6rem] text-field">Discord API · FFmpeg</div>
        </div>
      )

    case 'diabetes':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0d1013] p-4 font-mono text-[0.65rem]">
          <div className="flex items-center justify-between text-muted">
            <span>RESEARCH // T2D PRS + ML</span>
            <span className="text-bone-dim">SHAP</span>
          </div>
          <div className="rounded border border-line bg-surface p-2.5 text-[0.62rem]">
            <div className="text-bone">Polygenic + Clinical Risk Fusion</div>
            <div className="mt-1 text-muted">5-fold CV AUC 0.839 · Research only</div>
          </div>
          <div className="text-[0.6rem] text-field">XGBoost · Scikit-learn · Streamlit</div>
        </div>
      )
  }
}
