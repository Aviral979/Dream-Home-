'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, X } from 'lucide-react'

export default function MapPage() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col pt-32 px-6 items-center justify-center">
      <Link href="/tools" className="absolute top-8 right-8 text-white/70 hover:text-white transition-colors z-50">
        <X size={32} />
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 p-12 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-md"
      >
        <MapPin size={48} className="mx-auto text-white/80 mb-6" />
        <h1 className="text-3xl md:text-5xl font-light text-white tracking-widest uppercase mb-4">
          Global Architecture Map
        </h1>
        <p className="text-white/60 max-w-lg mx-auto leading-relaxed mb-8">
          The interactive map component (Mapbox GL) has been temporarily disabled to ensure maximum stability and fast loading across all devices. 
        </p>
        <p className="text-sm tracking-widest uppercase text-white/40">
          Core UI Available - 3D Experience running smoothly
        </p>
      </motion.div>
    </div>
  )
}
