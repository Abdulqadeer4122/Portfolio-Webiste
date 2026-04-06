'use client'

import { motion } from 'framer-motion'
import { EXPERIENCE } from '@/lib/constants'

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            My Journey
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100">
            Professional <span className="text-gradient-gold">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block"
               style={{ background: 'linear-gradient(to bottom, rgba(212,168,83,0.6) 0%, rgba(212,168,83,0.1) 100%)', transform: 'translateX(-50%)' }} />

          <div className="space-y-16">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.company + exp.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex flex-col lg:flex-row gap-8 items-start ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-1/2 top-6 w-5 h-5 rounded-full border-4 border-navy bg-gold hidden lg:flex items-center justify-center z-10"
                  style={{ transform: 'translateX(-50%)', boxShadow: '0 0 0 4px rgba(212,168,83,0.15), 0 0 20px rgba(212,168,83,0.4)' }}
                />

                {/* Card */}
                <div className={`w-full lg:w-[46%] ${i % 2 === 0 ? '' : 'lg:ml-auto'}`}>
                  <div className="bg-navy-card border border-navy-border rounded-xl p-7 hover:border-gold/40 hover:shadow-gold-sm transition-all duration-300">

                    {/* Header row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-slate-100 font-bold font-heading text-xl leading-tight">
                          {exp.title}
                        </h3>
                        <p className="text-gold font-semibold text-base mt-0.5">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block text-xs bg-gold/10 text-gold border border-gold/25 rounded-full px-3 py-1 font-medium">
                          {exp.period}
                        </span>
                        <p className="text-slate-500 text-xs mt-1.5 flex items-center justify-end gap-1">
                          <span>📍</span> {exp.location}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4 border-l-2 border-gold/30 pl-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-500">
                          <span className="text-gold flex-shrink-0 mt-0.5 text-xs">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block lg:w-[46%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
