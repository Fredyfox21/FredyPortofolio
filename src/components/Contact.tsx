import { motion } from 'framer-motion'

const links = [
  {
    label: 'Email',
    value: 'toledogoat82@gmail.com',
    href: 'mailto:toledogoat82@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/fredyfernandez',
    href: 'https://linkedin.com/in/fredyfernandez',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/fredyfernandez',
    href: 'https://github.com/fredyfernandez',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto pb-32">
      <p className="chapter-label">✦ Spellbook — Chapter V ✦</p>
      <h2 className="section-heading mb-6">Send an Owl</h2>
      <p className="text-parchment-100/60 max-w-lg mb-14 text-base leading-relaxed">
        Open to software engineering and backend roles, cybersecurity positions, and anything
        interesting involving distributed systems or defense tech.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="parchment-panel p-5 flex flex-col gap-3 hover:border-brass-300/50 transition-colors duration-200 group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-brass-300/60 group-hover:text-brass-300 transition-colors duration-200">
              {link.icon}
            </span>
            <div>
              <p className="text-xs tracking-widest uppercase text-parchment-100/40 mb-1">{link.label}</p>
              <p className="text-sm text-parchment-100/70 group-hover:text-parchment-50 transition-colors duration-200 break-all">
                {link.value}
              </p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Resume download */}
      <motion.a
        href="/resume.pdf"
        download
        className="inline-flex items-center gap-3 px-7 py-3.5 border border-brass-300/50 text-brass-300
                   font-display text-base tracking-wide hover:bg-brass-300/10 transition-all duration-200"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.5 }}
        whileHover={{ boxShadow: '0 0 16px 2px rgba(212,168,67,0.18)' }}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Download Résumé
      </motion.a>

      <div className="gold-divider mt-20" />
      <p className="text-center text-parchment-100/25 text-xs tracking-widest">
        © 2026 Fredy Fernandez · Crafted with Vite + React + Framer Motion
      </p>
    </section>
  )
}
