'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

export default function StatsBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { label: "Design Styles", value: 5, suffix: "+" },
    { label: "3D Models", value: 42, suffix: "" },
    { label: "Customizable Items", value: 120, suffix: "+" },
    { label: "Global Inspirations", value: 4, suffix: "" },
  ]

  return (
    <section ref={ref} className="py-24 bg-zinc-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              className="flex flex-col"
            >
              <div className="text-4xl md:text-6xl font-light text-white mb-2 flex items-baseline justify-center md:justify-start">
                <AnimatedCounter from={0} to={stat.value} trigger={isInView} />
                <span className="text-xl md:text-3xl ml-1 text-white/50">{stat.suffix}</span>
              </div>
              <div className="text-xs uppercase tracking-widest text-white/50 font-medium whitespace-nowrap">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
