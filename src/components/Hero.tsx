'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { TYPING_PHRASES, BIO } from '@/lib/constants'

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}))

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  // Build TypeAnimation sequence
  const sequence: (string | number)[] = []
  TYPING_PHRASES.forEach((phrase) => {
    sequence.push(phrase, 2200)
  })

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        {/* Radial gradient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/[0.03] rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-indigo-500/[0.04] rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gold/[0.04] rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle, #d4a85318 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Floating particles */}
        {mounted && PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gold/30"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-24">

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="inline-flex items-center gap-2 text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for opportunities
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-4"
            >
              Abdul{' '}
              <span className="text-gradient-gold">Qadeer</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-xl sm:text-2xl font-heading text-slate-400 mb-6 h-9"
            >
              {mounted && (
                <TypeAnimation
                  sequence={sequence}
                  wrapper="span"
                  speed={55}
                  deletionSpeed={70}
                  repeat={Infinity}
                  className="text-gold font-medium"
                />
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
            >
              {BIO}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollTo('#projects')}
                className="group relative px-8 py-3.5 bg-gold text-navy font-semibold rounded-md overflow-hidden transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] focus:outline-none shadow-gold-md"
              >
                <span className="relative z-10">View My Work</span>
                <span className="absolute inset-0 bg-gold-dark opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="px-8 py-3.5 border border-gold text-gold font-semibold rounded-md hover:bg-gold/10 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] focus:outline-none"
              >
                Get In Touch
              </button>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-8 justify-center lg:justify-start mt-12"
            >
              {[
                { value: '2+', label: 'Years Experience' },
                { value: '7+', label: 'AI Projects Shipped' },
                { value: '100%', label: 'Client Satisfaction' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="text-2xl font-bold font-heading text-gold">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Headshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              {/* Outer glow */}
              <div className="absolute inset-0 rounded-full bg-gold/20 blur-2xl animate-pulse-slow" />
              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border-2 border-gold/20 animate-spin-slow"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 75%, rgba(212,168,83,0.6) 100%)',
                }}
              />
              {/* Static ring */}
              <div className="absolute inset-3 rounded-full border border-gold/20" />
              {/* Photo container */}
              <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-gold/80 shadow-gold-lg bg-navy-card">
                <img
                  src="/images/headshot.jpg"
                  alt="Abdul Qadeer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.currentTarget
                    img.style.display = 'none'
                    const parent = img.parentElement
                    if (parent) {
                      parent.style.background =
                        'linear-gradient(135deg, #1a2035 0%, #111827 100%)'
                      const span = document.createElement('span')
                      span.textContent = 'AQ'
                      span.style.cssText =
                        'color:#d4a853;font-size:3.5rem;font-weight:700;font-family:var(--font-space-grotesk),sans-serif;display:flex;align-items:center;justify-content:center;height:100%;'
                      parent.appendChild(span)
                    }
                  }}
                />
              </div>
              {/* Corner accent dots */}
              {[0, 90, 180, 270].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-2.5 h-2.5 rounded-full bg-gold/60"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${deg}deg) translateY(-${(56 * 1.25) / 2}px) translateX(-50%)`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-600 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-9 border border-slate-700 rounded-full flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
