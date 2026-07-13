import { motion } from 'framer-motion'

interface Role {
  title: string
  org: string
  period: string
  bullets: string[]
}

const roles: Role[] = [
  {
    title: 'Full Stack Developer Intern',
    org: 'Wavelength · 563rd Electronic Warfare Squadron · U.S. Air Force',
    period: '2024 – 2025',
    bullets: [
      'Built and deployed the Backend API Generator, cutting service scaffolding time from ~5 months to ~30 minutes.',
      'Developed RESTful APIs with ASP.NET Core; authored Zod schemas and generic CRUD patterns used across multiple internal systems.',
      'Collaborated with DoD engineering teams under an Interim Secret Clearance.',
    ],
  },
  {
    title: 'Scholar / Software Engineer Intern',
    org: 'Griffiss Institute & Air Force Research Laboratory (AFRL)',
    period: '2023 – 2024',
    bullets: [
      'Contributed to research-grade software at AFRL alongside academic scholars.',
      'Developed tooling for data analysis and visualization pipelines used by research teams.',
      'Gained exposure to defense-sector software standards and cybersecurity practices.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <p className="chapter-label">✦ Spellbook — Chapter IV ✦</p>
      <h2 className="section-heading mb-16">Field Experience</h2>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 md:left-5 top-2 bottom-2 w-px bg-brass-500/20" />

        <div className="flex flex-col gap-12">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              className="relative pl-8 md:pl-16"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
            >
              {/* Timeline dot */}
              <div className="absolute left-[-4px] md:left-[17px] top-1.5 w-2.5 h-2.5 rounded-full bg-brass-300/60 border border-brass-300/40" />

              <div className="parchment-panel p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="font-display text-xl text-parchment-50">{role.title}</h3>
                    <p className="text-xs text-parchment-100/50 mt-0.5 tracking-wide">{role.org}</p>
                  </div>
                  <span className="text-xs text-brass-300/60 tracking-widest uppercase shrink-0 mt-1">
                    {role.period}
                  </span>
                </div>

                <ul className="space-y-2 mt-4">
                  {role.bullets.map(b => (
                    <li key={b} className="flex gap-3 text-sm text-parchment-100/70 leading-relaxed">
                      <span className="text-brass-300/50 mt-0.5 shrink-0">◆</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
