'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

const FRAME_COUNT = 229

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [images, setImages] = useState<HTMLImageElement[]>([])
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Optimized: Load images on demand rather than preloading all 200+ at once
  useEffect(() => {
    const firstFrame = new Image()
    firstFrame.src = `/assets/main/ezgif-frame-001.jpg`
    firstFrame.onload = () => {
      setImages(prev => {
        const newImages = [...prev]
        newImages[0] = firstFrame
        return newImages
      })
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      if (canvas && ctx) {
        ctx.drawImage(firstFrame, 0, 0, canvas.width, canvas.height)
      }
    }
  }, [])

  const { heroAudioPlayed, setHeroAudioPlayed } = useAppStore()
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio('/assets/door_sound.mp3')
    audioRef.current.load()
  }, [])

  // Map scroll progress to frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1])

  const drawFrame = (img: HTMLImageElement) => {
    if (canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (ctx) {
        const hRatio = canvas.width / img.width
        const vRatio = canvas.height / img.height
        const ratio = Math.max(hRatio, vRatio)
        const centerShift_x = (canvas.width - img.width * ratio) / 2
        const centerShift_y = (canvas.height - img.height * ratio) / 2
        
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, img.width, img.height,
          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio)
      }
    }
  }

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.floor(latest)
    
    // Load frame if not already loaded
    if (!images[index]) {
      const img = new Image()
      const frameNum = String(index + 1).padStart(3, '0')
      img.src = `/assets/main/ezgif-frame-${frameNum}.jpg`
      img.onload = () => {
        setImages(prev => {
          const newImages = [...prev]
          newImages[index] = img
          return newImages
        })
        drawFrame(img)
      }
    } else {
      drawFrame(images[index])
    }

    // Audio Trigger Logic
    if (index === 17 || index === 18) {
      if (!heroAudioPlayed && audioRef.current) {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e))
        setHeroAudioPlayed(true)
      }
    } else if (index < 16) {
      if (heroAudioPlayed) {
        setHeroAudioPlayed(false)
      }
    }
  })

  // Set canvas size
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth
        canvasRef.current.height = window.innerHeight
      }
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />
        
        <div className="absolute bottom-12 left-6 md:left-12 flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <h1 className="text-5xl md:text-8xl font-light tracking-tighter uppercase text-white mix-blend-difference">
              Dream<br />Home
            </h1>
            <p className="mt-4 text-white/70 max-w-md text-sm tracking-widest uppercase">
              Scroll to explore
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
