'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider'

const FRAME_COUNT = 293

export default function TransformationScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [images, setImages] = useState<HTMLImageElement[]>([])
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Load initial frame and then on-demand
  useEffect(() => {
    const firstFrame = new Image()
    firstFrame.src = `/assets/second/ezgif-frame-001.jpg`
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
    if (!images[index]) {
      const img = new Image()
      const frameNum = String(index + 1).padStart(3, '0')
      img.src = `/assets/second/ezgif-frame-${frameNum}.jpg`
      img.onload = () => {
        setImages(prev => {
          const newImg = [...prev]
          newImg[index] = img
          return newImg
        })
        drawFrame(img)
      }
    } else {
      drawFrame(images[index])
    }
  })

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
    <div className="relative w-full bg-black">
      <div ref={containerRef} className="h-[400vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full block opacity-60" 
          />
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
          
          <div className="absolute z-10 text-center pointer-events-none">
            <h2 className="text-4xl md:text-7xl font-light text-white tracking-widest uppercase mb-4">
              Transformation
            </h2>
            <p className="text-white/70 max-w-lg mx-auto px-6 text-sm md:text-base">
              Watch an empty space become a masterpiece as you scroll.
            </p>
          </div>
        </div>
      </div>

      <div className="py-32 px-6 max-w-7xl mx-auto relative z-20 bg-black">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-5xl font-light text-white uppercase tracking-wider mb-4">
            Compare The Details
          </h3>
          <p className="text-white/60 text-sm tracking-widest uppercase">Drag to explore the difference</p>
        </div>
        
        <BeforeAfterSlider 
          beforeImage="/assets/second/ezgif-frame-001.jpg" 
          afterImage="/assets/second/ezgif-frame-293.jpg" 
        />
      </div>
    </div>
  )
}
