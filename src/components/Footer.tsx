import { CONTACT } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="py-8 border-t border-navy-border bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-slate-500 text-sm">
            © 2024{' '}
            <span className="text-gold font-medium">Abdul Qadeer</span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-gold transition-colors duration-200 text-sm"
            >
              LinkedIn
            </a>
            <span className="text-navy-border">·</span>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-gold transition-colors duration-200 text-sm"
            >
              GitHub
            </a>
            <span className="text-navy-border">·</span>
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-slate-500 hover:text-gold transition-colors duration-200 text-sm"
            >
              Email
            </a>
          </div>

          
        </div>
      </div>
    </footer>
  )
}
