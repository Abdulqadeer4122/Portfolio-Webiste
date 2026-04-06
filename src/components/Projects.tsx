'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS, getTechColor } from '@/lib/constants'

const PLACEHOLDER_LINKS = new Set([
  'NOVARIS_DEMO_LINK',
  'SYLA_DEMO_LINK',
  'TAG_DEMO_LINK',
  'FLZR_DEMO_LINK',
])

// Projects that have real screenshot images
const PROJECTS_WITH_IMAGES = new Set(['novaris', 'syla', 'tag'])

// Unique accent colors per project for the placeholder card
const PLACEHOLDER_ACCENTS: Record<string, { primary: string; secondary: string; glow: string }> = {
  'sales-agent':      { primary: '#34d399', secondary: '#059669', glow: 'rgba(52,211,153,0.12)' },
  'hr-assistant':     { primary: '#a78bfa', secondary: '#7c3aed', glow: 'rgba(167,139,250,0.12)' },
  'srs-generator':    { primary: '#60a5fa', secondary: '#2563eb', glow: 'rgba(96,165,250,0.12)' },
  'trading-assistant':{ primary: '#fbbf24', secondary: '#d97706', glow: 'rgba(251,191,36,0.12)'  },
}

// Tech icon abbreviation map for placeholder badges
const TECH_SHORT: Record<string, string> = {
  FastAPI: 'FA', LangGraph: 'LG', LangChain: 'LC', PostgreSQL: 'PG',
  PGVector: 'PGV', Redis: 'RD', Docker: 'DK', 'AWS EC2': 'AWS',
  Nginx: 'NX', Celery: 'CY', Stripe: 'ST', JWT: 'JWT', RBAC: 'RB',
  'Google OAuth': 'GO',
}

// Decorative circuit-board SVG pattern, unique per project
function CircuitPattern({ id, accent }: { id: string; accent: { primary: string; secondary: string } }) {
  const patterns: Record<string, JSX.Element> = {
    'sales-agent': (
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke={accent.primary} strokeWidth="0.3" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#grid-${id})`} />
        {/* Horizontal bus lines */}
        <line x1="0" y1="48" x2="320" y2="48" stroke={accent.primary} strokeWidth="0.8" opacity="0.3" />
        <line x1="0" y1="112" x2="320" y2="112" stroke={accent.primary} strokeWidth="0.8" opacity="0.3" />
        {/* Vertical drops */}
        <line x1="64"  y1="0"  x2="64"  y2="48"  stroke={accent.primary} strokeWidth="0.8" opacity="0.25" />
        <line x1="160" y1="48" x2="160" y2="112" stroke={accent.primary} strokeWidth="0.8" opacity="0.25" />
        <line x1="256" y1="48" x2="256" y2="160" stroke={accent.primary} strokeWidth="0.8" opacity="0.25" />
        {/* Nodes */}
        {[
          [64, 48], [160, 48], [256, 48],
          [64, 112], [160, 112], [256, 112],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.5" fill={accent.secondary} opacity="0.6" />
        ))}
        {/* Central chip */}
        <rect x="128" y="56" width="64" height="48" rx="4" fill="none" stroke={accent.primary} strokeWidth="1" opacity="0.5" />
        <rect x="136" y="64" width="48" height="32" rx="2" fill={accent.secondary} opacity="0.15" />
        {/* Pin marks */}
        {[0,1,2,3].map(i => (
          <line key={i} x1={128} y1={72 + i * 8} x2={120} y2={72 + i * 8} stroke={accent.primary} strokeWidth="0.8" opacity="0.5" />
        ))}
        {[0,1,2,3].map(i => (
          <line key={i} x1={192} y1={72 + i * 8} x2={200} y2={72 + i * 8} stroke={accent.primary} strokeWidth="0.8" opacity="0.5" />
        ))}
        {/* Dots scattered */}
        {[[32,80],[288,80],[96,130],[224,26]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="2" fill={accent.primary} opacity="0.35" />
        ))}
      </svg>
    ),

    'hr-assistant': (
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <pattern id={`dots-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill={accent.primary} opacity="0.2" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#dots-${id})`} />
        {/* Agent nodes — three circles representing supervisor + agents */}
        <circle cx="160" cy="80" r="22" fill="none" stroke={accent.primary} strokeWidth="1" opacity="0.5" />
        <circle cx="160" cy="80" r="14" fill={accent.secondary} opacity="0.2" />
        <circle cx="68" cy="48" r="14" fill="none" stroke={accent.primary} strokeWidth="0.8" opacity="0.4" />
        <circle cx="68" cy="48" r="8"  fill={accent.secondary} opacity="0.15" />
        <circle cx="252" cy="48" r="14" fill="none" stroke={accent.primary} strokeWidth="0.8" opacity="0.4" />
        <circle cx="252" cy="48" r="8"  fill={accent.secondary} opacity="0.15" />
        <circle cx="68" cy="112" r="14" fill="none" stroke={accent.primary} strokeWidth="0.8" opacity="0.4" />
        <circle cx="68" cy="112" r="8"  fill={accent.secondary} opacity="0.15" />
        <circle cx="252" cy="112" r="14" fill="none" stroke={accent.primary} strokeWidth="0.8" opacity="0.4" />
        <circle cx="252" cy="112" r="8"  fill={accent.secondary} opacity="0.15" />
        {/* Edges */}
        {[[160,58,68,62],[160,58,252,62],[160,102,68,98],[160,102,252,98]].map(([x1,y1,x2,y2],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent.primary} strokeWidth="0.8" strokeDasharray="4 3" opacity="0.4" />
        ))}
        {/* Flow arrows */}
        <polygon points="74,53 80,48 74,43" fill={accent.primary} opacity="0.4" />
        <polygon points="246,53 240,48 246,43" fill={accent.primary} opacity="0.4" />
      </svg>
    ),

    'srs-generator': (
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <pattern id={`lines-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="20" x2="20" y2="0" stroke={accent.primary} strokeWidth="0.3" opacity="0.2" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#lines-${id})`} />
        {/* Linear pipeline — 4 boxes */}
        {['I', 'S', 'G', 'R'].map((label, i) => {
          const x = 24 + i * 74
          return (
            <g key={i}>
              <rect x={x} y="60" width="52" height="40" rx="4" fill="none" stroke={accent.primary} strokeWidth="1" opacity="0.5" />
              <rect x={x+4} y="64" width="44" height="32" rx="2" fill={accent.secondary} opacity="0.12" />
              <text x={x+26} y="84" textAnchor="middle" fill={accent.primary} fontSize="13" fontWeight="600" opacity="0.7">{label}</text>
              {i < 3 && (
                <line x1={x+52} y1="80" x2={x+70} y2="80" stroke={accent.primary} strokeWidth="1" opacity="0.4" />
              )}
              {i < 3 && (
                <polygon points={`${x+70},76 ${x+76},80 ${x+70},84`} fill={accent.primary} opacity="0.45" />
              )}
            </g>
          )
        })}
        {/* Refinement loop arc */}
        <path d="M 270 60 Q 310 20 290 20 Q 50 20 50 60" fill="none" stroke={accent.primary} strokeWidth="0.8" strokeDasharray="5 3" opacity="0.3" />
        <polygon points="52,56 46,62 58,62" fill={accent.primary} opacity="0.3" />
        {/* Decorative doc lines */}
        {[106,114,122,130].map((y,i) => (
          <line key={i} x1="24" y1={y} x2={24 + (i%2===0?40:28)} y2={y} stroke={accent.primary} strokeWidth="0.6" opacity="0.2" />
        ))}
      </svg>
    ),

    'trading-assistant': (
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <pattern id={`grid2-${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={accent.primary} strokeWidth="0.3" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#grid2-${id})`} />
        {/* Candlestick-style chart */}
        {[
          [32, 100, 80, 60, 110],
          [64, 90, 72, 55, 100],
          [96, 70, 60, 48, 85],
          [128, 60, 55, 42, 75],
          [160, 75, 65, 55, 88],
          [192, 55, 50, 38, 68],
          [224, 45, 42, 32, 58],
          [256, 50, 48, 35, 62],
          [288, 40, 38, 28, 52],
        ].map(([x, high, open, close, low], i) => {
          const bullish = close < open
          const color = bullish ? accent.primary : '#ef4444'
          return (
            <g key={i}>
              <line x1={x} y1={high} x2={x} y2={low} stroke={color} strokeWidth="0.8" opacity="0.5" />
              <rect
                x={x - 6} y={Math.min(open, close)}
                width="12" height={Math.abs(open - close) || 2}
                fill={bullish ? accent.secondary : '#991b1b'}
                opacity="0.55"
                rx="1"
              />
            </g>
          )
        })}
        {/* Trend line */}
        <polyline
          points="32,100 96,70 160,75 224,45 288,40"
          fill="none"
          stroke={accent.primary}
          strokeWidth="1.2"
          strokeDasharray="6 3"
          opacity="0.5"
        />
        {/* Baseline */}
        <line x1="16" y1="130" x2="304" y2="130" stroke={accent.primary} strokeWidth="0.5" opacity="0.3" />
      </svg>
    ),
  }

  return patterns[id] ?? patterns['sales-agent']
}

function ProjectPlaceholder({ project }: { project: typeof PROJECTS[number] }) {
  const accent = PLACEHOLDER_ACCENTS[project.id] ?? { primary: '#94a3b8', secondary: '#475569', glow: 'rgba(148,163,184,0.1)' }
  const topTech = project.tech.slice(0, 4)

  return (
    <div
      className="relative w-full overflow-hidden rounded-t-none rounded-b-none"
      style={{
        height: '172px',
        background: '#0a0f1e',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Circuit pattern */}
      <div className="absolute inset-0 opacity-100">
        <CircuitPattern id={project.id} accent={accent} />
      </div>

      {/* Radial glow from center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${accent.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Bottom fade into card body */}
      <div
        className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0a0f1e)' }}
      />

      {/* Floating label */}
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <span
          className="text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded"
          style={{
            background: `${accent.secondary}22`,
            border: `1px solid ${accent.primary}44`,
            color: accent.primary,
          }}
        >
          Preview
        </span>
      </div>

      {/* Tech badges bottom-right */}
      <div className="absolute bottom-3 right-3 flex gap-1.5 flex-wrap justify-end">
        {topTech.map((t) => (
          <span
            key={t}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded"
            style={{
              background: '#111827',
              border: `1px solid ${accent.primary}33`,
              color: accent.primary,
              opacity: 0.85,
            }}
          >
            {TECH_SHORT[t] ?? t.slice(0, 3).toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id))

  return (
    <section id="projects" className="py-24 lg:py-32 bg-navy-card/20 section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100 mb-4">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Production-grade AI systems built to solve real-world problems at scale.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => {
            const isExpanded = expanded === project.id
            const hasDemo = project.demoLink && !PLACEHOLDER_LINKS.has(project.demoLink)
            const hasPlaceholder = project.demoLink && PLACEHOLDER_LINKS.has(project.demoLink)
            const hasRealImage = PROJECTS_WITH_IMAGES.has(project.id)

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className={`group bg-navy-card border rounded-xl overflow-hidden transition-all duration-300 ${
                  isExpanded
                    ? 'border-gold/50 shadow-gold-md'
                    : 'border-navy-border hover:border-gold/35 hover:shadow-gold-sm'
                }`}
              >
                {/* ── Placeholder or real image banner ── */}
                {!hasRealImage && (
                  <ProjectPlaceholder project={project} />
                )}

                {hasRealImage && project.image && (
                  <div className="relative w-full overflow-hidden" style={{ height: '172px' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
                      style={{ background: 'linear-gradient(to bottom, transparent, var(--color-navy-card, #0d1424))' }}
                    />
                  </div>
                )}

                {/* ── Card body ── */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-slate-100 font-bold font-heading text-xl leading-tight group-hover:text-gold transition-colors duration-200 truncate">
                        {project.name}
                      </h3>
                      <p className="text-gold text-sm font-medium mt-1">{project.tagline}</p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech pills (preview) */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className={`text-xs px-2.5 py-1 rounded-full border font-medium ${getTechColor(t)}`}
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-xs px-2.5 py-1 rounded-full border border-navy-border text-slate-500 font-medium">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions row */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <button
                      onClick={() => toggle(project.id)}
                      className="text-sm text-slate-500 hover:text-gold transition-colors duration-200 flex items-center gap-1.5 focus:outline-none"
                      aria-expanded={isExpanded}
                    >
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-xs"
                      >
                        ▼
                      </motion.span>
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </button>

                    <div className="ml-auto">
                      {hasDemo && (
                        <a
                          href={project.demoLink!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-gold text-gold text-sm font-medium rounded-md hover:bg-gold hover:text-navy transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                        >
                          Watch Demo
                          <span className="text-xs">→</span>
                        </a>
                      )}
                      {hasPlaceholder && (
                        <span className="inline-flex items-center gap-2 px-4 py-2 border border-navy-border text-slate-600 text-sm font-medium rounded-md cursor-default select-none">
                          Demo Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* ── Expandable detail panel ── */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-navy-border px-6 pt-5 pb-6 bg-navy/40">
                        <h4 className="text-gold text-xs font-semibold uppercase tracking-[0.15em] mb-4">
                          Key Features
                        </h4>
                        <ul className="space-y-2.5 mb-5">
                          {project.details.map((d, di) => (
                            <motion.li
                              key={di}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: di * 0.05 }}
                              className="flex items-start gap-2.5 text-sm text-slate-400"
                            >
                              <span className="text-gold flex-shrink-0 mt-0.5 text-xs">▸</span>
                              {d}
                            </motion.li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-navy-border">
                          <h4 className="text-gold text-xs font-semibold uppercase tracking-[0.15em] mb-3">
                            Full Stack
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className={`text-xs px-2.5 py-1 rounded-full border font-medium ${getTechColor(t)}`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}