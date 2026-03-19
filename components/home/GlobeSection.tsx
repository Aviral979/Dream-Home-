'use client'

import React from 'react'
import Link from 'next/link'

export default function GlobeSection() {
  return (
    <section className="relative w-full py-32 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <div className="relative z-10 space-y-8 text-center md:text-left">
          <span className="text-xs uppercase tracking-[0.3em] text-white/50">Global Reach</span>
          <h2 className="text-4xl md:text-6xl font-light text-white tracking-wide uppercase">
            World Class <br/> Inspiration
          </h2>
          <p className="text-white/60 font-light leading-relaxed max-w-md mx-auto md:mx-0">
            From the minimalist streets of Tokyo to the rustic villas of the Mediterranean, explore architectural masterpieces categorized by worldly aesthetics.
          </p>
          <Link 
            href="/tools/map" 
            className="inline-block border border-white/30 rounded-full px-8 py-4 text-xs font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            data-cursor="hover"
          >
            Explore Map
          </Link>
        </div>

        <div className="relative w-full aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center mix-blend-screen">
          <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none md:block hidden" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-contain opacity-80 mix-blend-screen"
            style={{ filter: 'grayscale(100%) contrast(1.2)' }}
          >
            <source src="/assets/globe.mp4" type="video/mp4" />
          </video>
        </div>

      </div>
    </section>
  )
}
