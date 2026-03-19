'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { Sparkles, Diamond } from 'lucide-react'

export function LuxuryToggle() {
  const { isLuxuryMode, setLuxuryMode } = useAppStore()

  return (
    <button
      onClick={() => setLuxuryMode(!isLuxuryMode)}
      className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-500 overflow-hidden group
        ${isLuxuryMode 
          ? 'bg-black/40 border border-[#d4af37]/50 text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.2)] backdrop-blur-xl' 
          : 'bg-white/10 border border-white/20 text-white/70 backdrop-blur-md hover:bg-white/20'
        }`}
      data-cursor="hover"
    >
      <div className="relative z-10 flex items-center gap-2">
        {isLuxuryMode ? <Diamond size={16} className="animate-pulse" /> : <Sparkles size={16} />}
        <span className="text-xs tracking-[0.2em] font-light uppercase">
          {isLuxuryMode ? 'Luxury ON' : 'Luxury Mode'}
        </span>
      </div>
      
      {/* Background glow effect spanning from top-left to bottom-right when active */}
      {isLuxuryMode && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1.5 }}
          className="absolute inset-0 bg-gradient-to-tr from-[#d4af37]/20 to-transparent blur-md -z-10"
        />
      )}
    </button>
  )
}
