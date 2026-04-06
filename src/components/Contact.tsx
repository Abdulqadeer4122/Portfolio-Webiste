'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CONTACT } from '@/lib/constants'

const inputClass =
  'w-full bg-navy border border-navy-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-600 text-sm ' +
  'focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/25 transition-all duration-200 ' +
  'hover:border-slate-700'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const params = new URLSearchParams()
      params.append('form-name', 'contact')
      Object.entries(formData).forEach(([k, v]) => params.append(k, v))

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      })
      if (res.ok || res.status === 200 || res.redirected) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-navy-card/20 section-divider">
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
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-100 mb-4">
            Let&apos;s Build Something{' '}
            <span className="text-gradient-gold">Together</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a project in mind or want to chat about AI? I&apos;m open to opportunities and collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-navy-card border border-gold/40 rounded-xl p-10 text-center shadow-gold-md"
              >
                <div className="text-5xl mb-5">✅</div>
                <h3 className="text-slate-100 font-bold font-heading text-xl mb-3">
                  Message Received!
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />

                <div>
                  <label htmlFor="name" className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell me about your project or idea..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-sm">
                    Something went wrong. Please try emailing me directly at{' '}
                    <a href={`mailto:${CONTACT.email}`} className="text-gold underline">
                      {CONTACT.email}
                    </a>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-gold text-navy font-semibold py-3.5 rounded-lg hover:bg-gold-dark transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed shadow-gold-sm"
                >
                  {status === 'sending' ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            {/* Info card */}
            <div className="bg-navy-card border border-navy-border rounded-xl p-6 hover:border-gold/40 transition-all duration-300">
              <h3 className="text-slate-100 font-bold font-heading text-lg mb-5">
                Contact Information
              </h3>
              <div className="space-y-4">
                {[
                  { icon: '✉', label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
                  { icon: '📞', label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
                  { icon: '📍', label: 'Location', value: CONTACT.location, href: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs font-semibold uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-slate-300 text-sm hover:text-gold transition-colors duration-200"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-300 text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social card */}
            <div className="bg-navy-card border border-navy-border rounded-xl p-6 hover:border-gold/40 transition-all duration-300">
              <h3 className="text-slate-100 font-bold font-heading text-lg mb-4">
                Find Me Online
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 border border-navy-border rounded-lg text-slate-400 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-200 text-sm font-medium"
                >
                  <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 border border-navy-border rounded-lg text-slate-400 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-200 text-sm font-medium"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>

            {/* Availability badge */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
              <div>
                <p className="text-emerald-400 text-sm font-semibold">Currently Available</p>
                <p className="text-slate-500 text-xs mt-0.5">
                  Open to full-time, contract, and freelance opportunities
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
