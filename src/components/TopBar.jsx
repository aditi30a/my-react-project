import React from 'react'
import { motion } from 'framer-motion'

export default function TopBar({ isBrutal, onToggleBrutal, appState, faceDetected, modelsLoaded }) {
  return (
    <motion.div
      className="absolute top-0 inset-x-0 z-30 px-4 pt-4 pb-3 flex items-start justify-between"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
      style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
      }}
    >
      {/* Title */}
      <div>
        <h1
          className="font-display tracking-widest leading-none"
          style={{ fontSize: 'clamp(20px,5vw,28px)', color: '#ffffff', letterSpacing: '0.1em' }}
        >
          RED <span style={{ color: '#ff2e63', textShadow: '0 0 15px rgba(255,46,99,0.7)' }}>FLAG</span> DETECTOR
        </h1>
        <p
          className="font-mono mt-0.5"
          style={{ fontSize: '9px', color: '#888', letterSpacing: '0.2em', textTransform: 'uppercase' }}
        >
          AI exposing your vibe
          {!modelsLoaded && appState === 'live' && (
            <span style={{ color: '#ff7799', marginLeft: '4px' }}>· loading models...</span>
          )}
        </p>
      </div>

      {/* Right side: mode toggle + status */}
      <div className="flex flex-col items-end gap-2">
        {/* Brutal mode toggle */}
        <motion.button
          onClick={onToggleBrutal}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full font-semibold transition-all"
          style={{
            background: isBrutal
              ? 'rgba(255,46,99,0.2)'
              : 'rgba(255,255,255,0.07)',
            border: isBrutal
              ? '1px solid rgba(255,46,99,0.5)'
              : '1px solid rgba(255,255,255,0.12)',
            color: isBrutal ? '#ff6688' : '#888',
            fontSize: '11px',
            backdropFilter: 'blur(10px)',
          }}
          whileTap={{ scale: 0.94 }}
        >
          <span>{isBrutal ? '💀' : '😌'}</span>
          <span>{isBrutal ? 'BRUTAL' : 'NORMAL'}</span>
          {/* Toggle pill */}
          <div
            className="w-7 h-3.5 rounded-full relative transition-all"
            style={{ background: isBrutal ? '#ff2e63' : '#333' }}
          >
            <motion.div
              className="absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white"
              animate={{ left: isBrutal ? '14px' : '2px' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            />
          </div>
        </motion.button>

        {/* Face detection status */}
        {appState === 'live' && (
          <div className="flex items-center gap-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: faceDetected ? '#ff2e63' : '#444' }}
              animate={faceDetected ? { opacity: [1, 0.4, 1] } : { opacity: 0.4 }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <span
              className="font-mono"
              style={{ fontSize: '9px', color: faceDetected ? '#ff8899' : '#444', letterSpacing: '0.12em' }}
            >
              {faceDetected ? 'FACE LOCKED' : 'SCANNING...'}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
