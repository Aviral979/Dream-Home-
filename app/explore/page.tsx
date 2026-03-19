'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FILTERS = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Exterior']

const ACTUAL_IMAGES = [
  'Bohemian%20Dreams.jpeg', 'Loft%20Kitchen.jpeg', 'Mediterranean%20Villa.jpeg', 
  'Nordic%20Kitchen%20Haven.jpeg', 'Private%20Spa%20Retreat.jpeg', 'Pure%20Form.png',
  'Sunlit%20Modern%20Living.jpeg', 'Wabi-Sabi%20Corner.jpeg', 'White%20Canvas%20Living.jpeg',
  'Zen%20Master%20Suite.jpeg', 'garden%20lounge.jpeg', 'micro%20apartment.jpeg'
];

// Mock data using real images
const PROJECTS = ACTUAL_IMAGES.map((img, i) => ({
  id: i,
  title: img.replace('%20', ' ').replace('.jpeg', '').replace('.png', '').replace('.jpg', ''),
  category: FILTERS[Math.floor(Math.random() * (FILTERS.length - 1)) + 1],
  image: `/assets/design-explorer/${img}`
}))

export default function ExplorePage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter)

  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-16 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-light text-white uppercase tracking-widest mb-4">Explore</h1>
            <p className="text-white/60 font-light max-w-md">Discover curated spaces designed to elevate modern living standards.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(filter => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-colors ${activeFilter === filter ? 'bg-white text-black' : 'bg-white/5 border border-white/10 text-white hover:bg-white/20'}`}
                data-cursor="hover"
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        <motion.div layout className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="relative group cursor-zoom-in break-inside-avoid rounded-xl overflow-hidden"
                onClick={() => setSelectedImage(project.image)}
                data-cursor="hover"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none">
                  <span className="text-white text-lg font-medium tracking-wide">{project.title}</span>
                  <span className="text-white/70 text-xs uppercase tracking-widest">{project.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal View */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
              onClick={() => setSelectedImage(null)}
            >
              <motion.img 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={selectedImage}
                className="max-w-full max-h-[90vh] object-contain rounded-sm"
                alt="Enlarged"
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
