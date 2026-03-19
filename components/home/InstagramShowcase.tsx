'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function InstagramShowcase() {
  const images = [
    'Bohemian Dreams.jpeg',
    'Loft Kitchen.jpeg',
    'Mediterranean Villa.jpeg',
    'Nordic Kitchen Haven.jpeg',
    'Private Spa Retreat.jpeg',
    'Pure Form.png'
  ]

  return (
    <section className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-4xl md:text-6xl font-light text-white uppercase tracking-widest mb-4">
              Community
            </h2>
            <p className="text-white/60 font-light max-w-sm">
              Follow our journey of curating the finest aesthetic interiors globally.
            </p>
          </div>
          <a 
            href="https://www.instagram.com/dream._home_designs/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-widest border-b border-white hover:text-white/70 hover:border-white/70 pb-1 transition-colors"
            data-cursor="hover"
          >
            @dream._home_designs
          </a>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {images.map((filename, index) => (
            <motion.div 
              key={filename} 
              className="relative rounded-xl overflow-hidden group cursor-pointer break-inside-avoid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              data-cursor="hover"
            >
              <img 
                src={`/assets/design-explorer/${filename}`} 
                alt={`Instagram Showcase ${index}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback for missing images
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop'
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white text-sm uppercase tracking-widest font-medium">View Post</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
