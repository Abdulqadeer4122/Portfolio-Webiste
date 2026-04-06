'use client'

import { motion } from 'framer-motion'
import { SKILLS } from '@/lib/constants'

// ── Clean stroke-based SVG icons, 24×24 grid ──────────────────────────
const CategoryIcons: Record<string, React.ReactNode> = {
  'Languages & Frameworks': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />
    </svg>
  ),
  'Generative AI & LLM': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M12 3v2M12 19v2M3 12H1M23 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  'Search & Databases': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <ellipse cx="12" cy="5" rx="8" ry="2.5" />
      <path d="M4 5v5c0 1.38 3.582 2.5 8 2.5S20 11.38 20 10V5" />
      <path d="M4 10v4c0 1.38 3.582 2.5 8 2.5" />
      <path d="M4 14v4c0 1.38 3.582 2.5 8 2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="m21 21-1.5-1.5" />
    </svg>
  ),
  'Auth & Security': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6l-8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  'DevOps & Cloud': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  ),
  'Integrations': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-navy-card/20 section-divider">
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
            What I Work With
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100">
            Tech <span className="text-gradient-gold">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="bg-navy-card border border-navy-border rounded-xl p-6 hover:border-gold/40 hover:shadow-gold-sm transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-navy-border">
                <div className="w-7 h-7 flex items-center justify-center text-gold flex-shrink-0">
                  {CategoryIcons[group.category]}
                </div>
                <h3 className="text-slate-200 font-semibold font-heading text-sm">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.08 + si * 0.04 }}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium ${group.color}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
