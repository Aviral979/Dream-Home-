'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="relative py-48 bg-black flex items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-white/5 rounded-full blur-3xl z-0 pointer-events-none"></div>
      
      {/* Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] contrast-150 brightness-150 z-10" 
           style={{ backgroundImage: 'url("https://grains.vercel.app/grain.png")' }}></div>

      <div className="relative z-20 text-center px-6 max-w-3xl border border-white/10 rounded-3xl p-16 md:p-24 backdrop-blur-xl bg-white/5">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-light text-white mb-8 tracking-wide"
        >
          Ready to design?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-white/60 mb-12 max-w-md mx-auto leading-relaxed"
        >
          Start turning your ideas into a virtual reality with our advanced tools and community inspiration.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link 
            href="/tools" 
            className="inline-block bg-white text-black px-10 py-5 rounded-full font-medium uppercase tracking-widest text-sm hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
            data-cursor="hover"
          >
            Start Creating
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
