'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ModernHouseVideo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Parallax the video slightly
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      <motion.div 
        className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
        style={{ y }}
      >
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/assets/modernhouse.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 text-center px-6">
        <h2 className="text-4xl md:text-6xl font-light text-white uppercase tracking-widest mb-6">
          Modern Details
        </h2>
        <p className="text-white/70 max-w-xl mx-auto font-light leading-relaxed">
          Experience the pinnacle of contemporary design, where every material is chosen with purpose to create spaces that breathe and inspire.
        </p>
      </div>
    </section>
  )
}
