'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

export function StoryModeOverlay() {
  const { isStoryMode } = useAppStore()

  return (
    <AnimatePresence>
      {isStoryMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="fixed inset-0 pointer-events-none z-40 flex flex-col justify-end pb-32 items-center bg-gradient-to-t from-black/80 via-transparent to-black/20"
        >
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 1.5, ease: 'easeOut' }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-white tracking-wide mb-4">
              Welcome to your dream home...
            </h2>
            <div className="w-px h-16 bg-white/30 mx-auto" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
