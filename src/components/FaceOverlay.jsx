import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FaceOverlay({ faceBox, faceDetected, appState }) {
  if (!faceBox || !faceDetected) return null

  const { x, y, width, height } = faceBox
  const isScanning = appState === 'scanning'
  const isDone = appState === 'result'

  const pad = 18
  const bx = x - pad
  const by = y - pad
  const bw = width + pad * 2
  const bh = height + pad * 2

  return (
    <AnimatePresence>
      <motion.div
        key="face-box"
        className="absolute pointer-events-none"
        style={{ left: bx, top: by, width: bw, height: bh }}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.25 }}
      >

        {/* 🔥 MAIN GLOW BOX */}
        <motion.div
          className="absolute inset-0 rounded-lg"
          style={{
            border: `2px solid #ff2e63`,
            borderRadius: '10px',
            boxShadow: "0 0 20px #ff2e63, 0 0 40px #ff2e63"
          }}
          animate={{
            boxShadow: [
              "0 0 10px #ff2e63",
              "0 0 30px #ff2e63",
              "0 0 10px #ff2e63"
            ]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity
          }}
        />

        {/* 🔥 INNER FILL */}
        <div
          className="absolute inset-0 rounded-lg"
          style={{
            background: 'rgba(255,46,99,0.05)',
          }}
        />

        {/* 🔴 SCAN RINGS */}
        <motion.div
          className="absolute rounded-full"
          style={{
            border: '2px solid rgba(255,46,99,0.5)',
            width: '120%',
            height: '120%',
            top: '-10%',
            left: '-10%',
          }}
          animate={{
            scale: [0.8, 1.4],
            opacity: [0.6, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        />

        <motion.div
          className="absolute rounded-full"
          style={{
            border: '2px solid rgba(255,46,99,0.3)',
            width: '140%',
            height: '140%',
            top: '-20%',
            left: '-20%',
          }}
          animate={{
            scale: [0.8, 1.6],
            opacity: [0.4, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 1
          }}
        />

        {/* 🔥 CORNERS */}
        {['tl','tr','bl','br'].map((pos, i) => {
          const styles = {
            tl: { top: 0, left: 0, borderTop: '3px solid #ff2e63', borderLeft: '3px solid #ff2e63' },
            tr: { top: 0, right: 0, borderTop: '3px solid #ff2e63', borderRight: '3px solid #ff2e63' },
            bl: { bottom: 0, left: 0, borderBottom: '3px solid #ff2e63', borderLeft: '3px solid #ff2e63' },
            br: { bottom: 0, right: 0, borderBottom: '3px solid #ff2e63', borderRight: '3px solid #ff2e63' },
          }

          return (
            <div key={i} className="absolute" style={styles[pos]}>
              <div style={{ width: 18, height: 18 }} />
            </div>
          )
        })}

        {/* 🔥 LABEL */}
        <motion.div
          className="absolute -top-7 left-0 flex items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span
            className="text-xs font-mono uppercase"
            style={{ color: '#ff2e63', fontSize: '9px', letterSpacing: '0.15em' }}
          >
            {isScanning ? 'ANALYZING...' : isDone ? 'EXPOSED 💀' : 'VIBE DETECTED'}
          </span>

          <motion.span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#ff2e63' }}
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>

        {/* 🔥 SCAN LINE */}
        {isScanning && (
          <motion.div
            className="absolute inset-x-0"
            style={{
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #ff2e63, #fff, #ff2e63, transparent)'
            }}
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}

        {/* 🔥 DOTS */}
        {appState === 'live' && (
          <div className="absolute -bottom-6 left-0 flex gap-1">
            {[0,1,2].map(i => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full"
                style={{ background: '#ff2e63' }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
        )}

      </motion.div>
    </AnimatePresence>
  )
}