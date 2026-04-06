'use client'

import { motion } from 'framer-motion'
import { SERVICES } from '@/lib/constants'

// ── Clean stroke-based SVG icons, 24×24 grid ──────────────────────────
const ServiceIcons: Record<string, React.ReactNode> = {
  chip: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <path d="M9 4V2M12 4V2M15 4V2" />
      <path d="M9 22v-2M12 22v-2M15 22v-2" />
      <path d="M4 9H2M4 12H2M4 15H2" />
      <path d="M22 9h-2M22 12h-2M22 15h-2" />
    </svg>
  ),
  'search-db': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v4c0 1.38 3.134 2.5 7 2.5s7-1.12 7-2.5v-4" />
      <path d="M5 9.5v4c0 1.38 3.134 2.5 7 2.5" />
      <circle cx="17.5" cy="17.5" r="3" />
      <path d="m21 21-1.5-1.5" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <circle cx="12" cy="4.5" r="2" />
      <circle cx="4.5" cy="18" r="2" />
      <circle cx="19.5" cy="18" r="2" />
      <circle cx="12" cy="13" r="2" />
      <path d="M12 6.5v4.5M12 15v-2M6.2 16.8 10.4 14M17.8 16.8 13.6 14" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
    </svg>
  ),
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 section-divider">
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
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100 mb-6">
            What I <span className="text-gradient-gold">Do</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            I&apos;m an AI Backend Engineer specializing in production-ready intelligent systems.
            With 2+ years at Datics.ai, I bridge cutting-edge LLM research and real-world
            scalable software — turning ideas into shipped products.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative bg-navy-card border border-navy-border rounded-xl p-6 cursor-default
                         hover:border-gold/50 hover:shadow-gold-md transition-all duration-300
                         hover:-translate-y-1"
            >
              {/* Top accent line on hover */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />

              {/* Icon container */}
              <div className="w-11 h-11 mb-5 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold/15 group-hover:border-gold/35 transition-all duration-300">
                {ServiceIcons[service.iconKey]}
              </div>

              <h3 className="text-slate-100 font-semibold font-heading text-base mb-3 group-hover:text-gold transition-colors duration-200 leading-snug">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
