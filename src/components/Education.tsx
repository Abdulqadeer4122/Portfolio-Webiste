'use client'

import { motion } from 'framer-motion'
import { EDUCATION } from '@/lib/constants'

export default function Education() {
  return (
    <section id="education" className="py-24 lg:py-32 section-divider">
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
            Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100">
            Education &{' '}
            <span className="text-gradient-gold">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="bg-navy-card border border-navy-border rounded-xl p-8 hover:border-gold/40 hover:shadow-gold-sm transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center text-gold flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
                  <path d="M6 12v5c3.33 1.67 8.67 1.67 12 0v-5" />
                </svg>
              </div>
              <h3 className="text-slate-100 font-bold font-heading text-xl">Education</h3>
            </div>

            <div className="flex gap-5">
              <div className="w-0.5 flex-shrink-0 bg-gradient-to-b from-gold to-gold/10 rounded-full self-stretch min-h-[80px]" />
              <div>
                <h4 className="text-slate-100 font-semibold font-heading text-lg leading-snug">
                  {EDUCATION.degree}
                </h4>
                <p className="text-gold font-medium mt-1.5">{EDUCATION.institution}</p>
                <div className="flex items-center gap-1.5 mt-3 text-slate-500 text-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 flex-shrink-0">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  <span>{EDUCATION.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-navy-card border border-navy-border rounded-xl p-8 hover:border-gold/40 hover:shadow-gold-sm transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center text-gold flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
                </svg>
              </div>
              <h3 className="text-slate-100 font-bold font-heading text-xl">Certifications</h3>
            </div>

            <div className="space-y-3">
              {EDUCATION.certifications.map((cert, i) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                  className="flex items-center gap-3 bg-navy/60 border border-navy-border rounded-lg px-4 py-3.5 hover:border-gold/35 hover:bg-gold/5 transition-all duration-200 group"
                >
                  <span className="text-gold text-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-200">✦</span>
                  <span className="text-slate-300 text-sm font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
