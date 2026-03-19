'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

export default function Preloader() {
  const { isPreloaderComplete, setPreloaderComplete } = useAppStore()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isPreloaderComplete) return

    // Preload some assets here if needed, or just simulate progress
    const duration = 2500 // 2.5 seconds minimum artificial loading for cinematic effect
    const intervalTime = 50
    const steps = duration / intervalTime

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      setProgress(Math.min(100, Math.floor((currentStep / steps) * 100)))

      if (currentStep >= steps) {
        clearInterval(timer)
        setTimeout(() => {
          setPreloaderComplete(true)
        }, 500)
      }
    }, intervalTime)

    return () => clearInterval(timer)
  }, [isPreloaderComplete, setPreloaderComplete])

  return (
    <AnimatePresence>
      {!isPreloaderComplete && (
        <motion.div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-black text-white"
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }} // smooth cinematic wipe
        >
          <div className="overflow-hidden mb-8">
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-light tracking-[0.2em] uppercase"
            >
              Dream Home
            </motion.h1>
          </div>
          
          <div className="w-64 md:w-96 h-[1px] bg-white/20 relative mt-4">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-white"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-4 text-sm font-light tracking-widest text-white/50">
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
