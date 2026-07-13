import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

interface Project {
  title: string
  subtitle: string
  tech: string[]
  summary: string
  detail: string
  challenge: string
}

const projects: Project[] = [
  {
    title: 'Let It Ride',
    subtitle: 'Real-time multiplayer quiz platform',
    tech: ['JavaScript', 'MVC', 'Tailwind CSS', 'Supabase Realtime'],
    summary:
      'A live quiz game where players bet virtual chips on answers in real time — built in a team of 3.',
    detail:
      'Players join a lobby, receive questions simultaneously, and wager chips on their confidence before each reveal. The host controls game flow; all state syncs across clients via Supabase Realtime channels. Results update live on a leaderboard.',
    challenge:
      'Synchronizing game state across clients without drift required designing a single source-of-truth in Supabase and having all clients subscribe to the same broadcast channel rather than polling, which eliminated the race conditions we hit in early iterations.',
  },
  {
    title: 'Backend API Generator',
    subtitle: 'Internship — 563rd Electronic Warfare Squadron, U.S. Air Force',
    tech: ['C#', '.NET', 'Zod', 'Generic CRUD', 'REST'],
    summary:
      'A code-generation tool that scaffolds production-ready backend services from schema definitions, reducing creation time from ~5 months to ~30 minutes.',
    detail:
      'Engineers define their resource schema using Zod-style type definitions; the generator emits a fully wired ASP.NET Core service with typed CRUD endpoints, DTOs, validators, and database migrations. The output matches internal style guides, so generated code passes review without manual cleanup.',
    challenge:
      'The hardest part was making the generated code feel hand-written rather than templated — generic enough to cover every resource type, but specific enough to produce clean, idiomatic C# that didn\'t require post-generation editing.',
  },
  {
    title: 'Terrain Visualization Tool',
    subtitle: 'LiDAR point-cloud rendering pipeline',
    tech: ['Python', 'PyVista', 'LiDAR'],
    summary:
      'A pipeline that ingests raw LiDAR elevation data and renders interactive 3-D terrain meshes for analysis.',
    detail:
      'The tool reads LAS/LAZ files, filters noise returns, triangulates the point cloud into a mesh, and renders it with PyVista for interactive inspection. Color mapping can be applied by elevation, intensity, or return classification.',
    challenge:
      'LiDAR files for even small areas contain tens of millions of points. Getting interactive frame rates required spatially chunking the data and only loading and rendering chunks within the view frustum — essentially implementing a minimal LOD system in Python.',
  },
]

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const reduced = useReducedMotion()

  return (
    <motion.div
      layout={!reduced}
      onClick={() => setExpanded(v => !v)}
      className="parchment-panel p-6 cursor-pointer group hover:border-brass-300/40 transition-colors duration-200"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl text-parchment-50 group-hover:text-brass-300 transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-xs text-parchment-100/50 mt-1 tracking-wide">{project.subtitle}</p>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-brass-300/60 text-2xl leading-none mt-1 shrink-0 select-none"
        >
          +
        </motion.span>
      </div>

      <p className="mt-4 text-parchment-100/70 text-sm leading-relaxed">{project.summary}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map(t => (
          <span
            key={t}
            className="text-xs px-2 py-1 border border-ravenclaw-light/40 text-ravenclaw-light/80 rounded-sm"
          >
            {t}
          </span>
        ))}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            key="detail"
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-5 border-t border-brass-500/15 mt-5 grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs tracking-widest uppercase text-brass-300/60 mb-2">What it does</p>
                <p className="text-sm text-parchment-100/70 leading-relaxed">{project.detail}</p>
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-brass-300/60 mb-2">Interesting challenge</p>
                <p className="text-sm text-parchment-100/70 leading-relaxed">{project.challenge}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <p className="chapter-label">✦ Spellbook — Chapter III ✦</p>
      <h2 className="section-heading mb-16">Enchanted Projects</h2>

      <div className="flex flex-col gap-6">
        {projects.map(p => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  )
}
