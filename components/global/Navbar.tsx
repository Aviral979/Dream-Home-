'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isHidden, setIsHidden] = useState(false)
  const { scrollY } = useScroll()
  const lastYRef = useRef(0)

  useMotionValueEvent(scrollY, "change", (y) => {
    const difference = y - lastYRef.current
    if (Math.abs(difference) > 30) {
      if (y > lastYRef.current && y > 100) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }
      lastYRef.current = y
    }
  })

  // Add magnetic effect wrapper to items maybe, but simplistic navigation first
  const navItems = [
    { name: 'Explore', href: '/explore' },
    { name: 'Tools', href: '/tools' },

    { name: 'About', href: '/about' },
  ]

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={isHidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 flex items-center justify-between"
    >
      <div className="flex-1">
        <Link href="/" className="inline-block" data-cursor="hover">
          {/* Need to ensure the public/assets/logo.jpg is available */}
          <div className="relative w-12 h-12 overflow-hidden rounded-full border border-white/20 hover:scale-105 transition-transform duration-300">
            <Image 
              src="/assets/logo.jpg" 
              alt="Dream Home Logo" 
              fill 
              className="object-cover"
              onError={(e) => {
                // Fallback if logo not found immediately
                e.currentTarget.style.display = 'none';
              }} 
            />
            <div className="absolute inset-0 bg-white flex items-center justify-center font-bold text-black" style={{ display: 'none' }} id="logo-fallback">DH</div>
          </div>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-8 bg-black/40 backdrop-blur-md px-8 py-3 rounded-full border border-white/10">
        {navItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors uppercase tracking-widest relative group"
            data-cursor="hover"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </nav>

      <div className="flex-1 flex justify-end">
        <Link href="/contact" className="hidden md:inline-flex items-center justify-center px-6 py-3 border border-white/30 rounded-full text-sm font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300 backdrop-blur-sm bg-black/20" data-cursor="hover">
          Contact
        </Link>
        
        {/* Mobile menu button */}
        <button className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 border border-white/20 rounded-full bg-black/40 backdrop-blur-md z-50">
          <span className="block w-4 h-[1px] bg-white" />
          <span className="block w-4 h-[1px] bg-white" />
        </button>
      </div>
    </motion.header>
  )
}
