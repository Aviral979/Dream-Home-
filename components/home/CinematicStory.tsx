'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function CinematicStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  const text = "A house is not just walls. It is light. It is space. It is emotion."
  const words = text.split(" ")

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-64 min-h-screen bg-black flex items-center justify-center px-6"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight flex flex-wrap gap-x-4 gap-y-2">
          {words.map((word, i) => {
            // Calculate an individual progress window for each word
            const start = i / words.length
            const end = start + (1 / words.length)
            
            return (
              <Word 
                key={i} 
                progress={scrollYProgress} 
                range={[start, end]}
              >{word}</Word>
            )
          })}
        </h2>
      </div>
    </section>
  )
}

function Word({ children, progress, range }: { children: string, progress: any, range: number[] }) {
  const opacity = useTransform(progress, range, [0.1, 1])
  const y = useTransform(progress, range, [20, 0])
  
  return (
    <motion.span 
      className="inline-block text-white" 
      style={{ opacity, y }}
    >
      {children}
    </motion.span>
  )
}
