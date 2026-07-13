import { motion, useReducedMotion } from 'framer-motion'

interface Skill {
  name: string
  offset: number
}

const categories: { label: string; skills: Skill[] }[] = [
  {
    label: 'Languages',
    skills: [
      { name: 'C#',     offset: 0 },
      { name: 'Java',   offset: 0.4 },
      { name: 'Go',     offset: 0.8 },
      { name: 'JS',     offset: 1.2 },
      { name: 'TS',     offset: 1.6 },
      { name: 'SQL',    offset: 2.0 },
      { name: 'Python', offset: 2.4 },
    ],
  },
  {
    label: 'Frameworks',
    skills: [
      { name: '.NET',         offset: 0.2 },
      { name: 'ASP.NET Core', offset: 0.7 },
      { name: 'React',        offset: 1.1 },
      { name: 'Next.js',      offset: 1.5 },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'SQL Server',  offset: 0.3 },
      { name: 'PostgreSQL',  offset: 0.9 },
      { name: 'Supabase',    offset: 1.4 },
    ],
  },
  {
    label: 'Data / ML',
    skills: [
      { name: 'TensorFlow', offset: 0.2 },
      { name: 'Pandas',     offset: 0.7 },
      { name: 'NumPy',      offset: 1.2 },
    ],
  },
  {
    label: 'Tools',
    skills: [
      { name: 'Git',     offset: 0.1 },
      { name: 'Docker',  offset: 0.6 },
      { name: 'VS Code', offset: 1.0 },
      { name: 'Postman', offset: 1.5 },
    ],
  },
]

function Bubble({ name, offset }: Skill) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      animate={
        reduced
          ? undefined
          : { y: [0, -8, 0] }
      }
      transition={
        reduced
          ? undefined
          : {
              duration: 3 + offset * 0.5,
              repeat: Infinity,
              ease: 'easeInOut' as const,
              delay: offset,
            }
      }
      whileHover={
        reduced
          ? {}
          : {
              scale: 1.15,
              boxShadow: '0 0 16px 4px rgba(212,168,67,0.45), 0 0 32px 8px rgba(212,168,67,0.18)',
            }
      }
      whileTap={reduced ? {} : { scale: 0.95 }}
      className="px-4 py-2 rounded-full border border-brass-500/30 bg-navy-800/70
                 text-parchment-100/80 text-sm font-body tracking-wide select-none
                 hover:text-brass-300 hover:border-brass-300/60 transition-colors duration-150"
      style={{ boxShadow: '0 0 6px 1px rgba(212,168,67,0.08)' }}
    >
      {name}
    </motion.div>
  )
}

export default function SkillBubbles() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <p className="chapter-label">✦ Spellbook — Chapter II ✦</p>
      <h2 className="section-heading mb-16">Arcane Arsenal</h2>

      <div className="flex flex-col gap-12">
        {categories.map(cat => (
          <div key={cat.label}>
            <p className="text-xs tracking-[0.25em] uppercase text-ravenclaw-light mb-5 font-body font-medium">
              — {cat.label} —
            </p>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map(skill => (
                <Bubble key={skill.name} {...skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
