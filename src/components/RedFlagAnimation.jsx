import React, { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function getFlagPositions(faceBox, containerW, containerH, count) {
  if (!faceBox) return []

  const { x, y, width, height } = faceBox
  const cx = x + width / 2
  const cy = y + height / 2

  const gap = 60

  const positions = [
    // TOP
    { x: cx - 100, y: y - gap - 20 },
    { x: cx + 40, y: y - gap },

    // LEFT
    { x: x - 180, y: cy - 40 },
    { x: x - 180, y: cy + 40 },

    // RIGHT
    { x: x + width + 20, y: cy - 40 },
    { x: x + width + 20, y: cy + 40 },

    // BOTTOM
    { x: cx - 100, y: y + height + gap },
    { x: cx + 40, y: y + height + gap + 20 },
  ]

  return positions.slice(0, count)
}

export default function RedFlagAnimation({ flags, faceBox, containerRef, show }) {
  const containerW = containerRef?.current?.offsetWidth || window.innerWidth
  const containerH = containerRef?.current?.offsetHeight || window.innerHeight

  const positions = useMemo(
    () => getFlagPositions(faceBox, containerW, containerH, flags.length),
    [faceBox, containerW, containerH, flags.length]
  )

  return (
    <AnimatePresence>
      {show && flags.map((flag, i) => {
        const pos = positions[i]
        if (!pos) return null

        return (
          <motion.div
            key={`flag-${i}`}
            className="absolute z-30 cursor-pointer"
            style={{ left: pos.x, top: pos.y }}

            initial={{
              opacity: 0,
              scale: 0.5,
              y: -40,
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              scale: 0.5,
            }}

            transition={{
              delay: i * 0.15,
              type: 'spring',
              stiffness: 200,
              damping: 15,
            }}

            whileHover={{
              scale: 1.15,
              rotate: 2,
            }}
          >
            {/* 🔥 FLAG UI */}
            <div className="flag-tag px-4 py-2 rounded-xl flex items-center gap-2 text-white font-semibold text-sm shadow-xl backdrop-blur-md">
              
              <span className="text-lg">🚩</span>

              <span className="leading-tight">
                {flag}
              </span>

            </div>
          </motion.div>
        )
      })}
    </AnimatePresence>
  )
}