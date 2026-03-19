'use client'
import { useEffect, useRef } from 'react'
import { animate } from 'framer-motion'

export function AnimatedCounter({ from, to, trigger }: { from: number, to: number, trigger: boolean }) {
  const nodeRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (trigger && nodeRef.current) {
      const controls = animate(from, to, {
        duration: 2,
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toString()
          }
        }
      })
      return () => controls.stop()
    }
  }, [from, to, trigger])

  return <span ref={nodeRef}>{from}</span>
}
