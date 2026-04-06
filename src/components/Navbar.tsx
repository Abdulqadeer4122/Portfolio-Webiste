'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/85 backdrop-blur-xl border-b border-navy-border shadow-[0_1px_0_0_rgba(30,41,59,0.8)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button
            onClick={() => scrollTo('#hero')}
            className="group flex items-center gap-2 focus:outline-none"
            aria-label="Go to top"
          >
            <span className="text-2xl font-bold font-heading text-gold group-hover:opacity-80 transition-opacity duration-200 tracking-tight">
              AQ
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-slate-400 hover:text-gold transition-colors duration-200 text-sm font-medium focus:outline-none relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="/resume.docx"
              download
              className="px-4 py-2 border border-gold text-gold text-sm font-medium rounded-md hover:bg-gold hover:text-navy transition-all duration-200 focus:outline-none"
            >
              Download CV
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-slate-400 hover:text-gold transition-colors focus:outline-none"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 bg-current origin-center transition-all duration-300 ${
                  mobileOpen ? 'rotate-45 translate-y-[7px]' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current origin-center transition-all duration-300 ${
                  mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-navy-card/95 backdrop-blur-xl border-b border-navy-border"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left text-slate-400 hover:text-gold transition-colors duration-200 py-3 px-2 text-sm font-medium border-b border-navy-border/50 last:border-0 focus:outline-none"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3">
                <a
                  href="/resume.docx"
                  download
                  className="block w-full text-center px-4 py-2.5 border border-gold text-gold text-sm font-medium rounded-md hover:bg-gold hover:text-navy transition-all duration-200"
                >
                  Download CV
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
