import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease },
  }),
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-24"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[600px] h-[600px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #1e3a5f 0%, transparent 70%)' }}
      />

      <motion.p
        className="chapter-label"
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        ✦ Spellbook — Chapter I ✦
      </motion.p>

      <motion.h1
        className="section-heading text-5xl md:text-7xl lg:text-8xl mt-3 mb-6 leading-none"
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        Fredy<br />
        <span className="text-brass-300">Fernandez</span>
      </motion.h1>

      <motion.p
        className="max-w-2xl text-parchment-100/80 text-lg leading-relaxed mb-10"
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        Computer Science student at Washington State University, graduated on May&nbsp;2026
        — GPA 3.51.
        Holder of a DoD Interim Secret Clearance. Passionate about software engineering,
        cybersecurity, and backend architecture.
      </motion.p>

      <motion.div
        className="flex flex-wrap gap-4"
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <a
          href="#projects"
          className="px-6 py-3 bg-brass-300/10 border border-brass-300/40 text-brass-300 font-display
                     text-base tracking-wide hover:bg-brass-300/20 transition-all duration-200"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 text-parchment-100/60 border border-parchment-100/20 font-display
                     text-base tracking-wide hover:text-parchment-100 hover:border-parchment-100/40 transition-all duration-200"
        >
          Get In Touch
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-parchment-100/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 bg-brass-300/30"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  )
}
