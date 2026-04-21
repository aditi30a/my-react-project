import React from 'react'
import { motion } from 'framer-motion'

export default function PermissionScreen({ error, onRetry }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black px-6">
      {/* Noise bg */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Glow bg */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,46,99,0.06) 0%, transparent 65%)',
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Icon */}
        <motion.div
          className="text-6xl mb-6"
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          🚩
        </motion.div>

        {/* Title */}
        <h1
          className="font-display mb-2"
          style={{ fontSize: '40px', color: '#fff', letterSpacing: '0.1em' }}
        >
          RED <span style={{ color: '#ff2e63' }}>FLAG</span>
        </h1>
        <h1
          className="font-display mb-6"
          style={{ fontSize: '40px', color: '#fff', letterSpacing: '0.1em', marginTop: '-8px' }}
        >
          DETECTOR
        </h1>

        {error ? (
          <div className="mb-6">
            <p className="text-sm mb-3" style={{ color: '#ff9999', lineHeight: 1.6 }}>{error}</p>
            <motion.button
              onClick={onRetry}
              className="btn-scan px-8 py-3 rounded-xl text-white font-bold"
              whileTap={{ scale: 0.96 }}
            >
              Try Again
            </motion.button>
          </div>
        ) : (
          <div>
            <p className="text-sm mb-6" style={{ color: '#666', lineHeight: 1.7 }}>
              Allow camera access to let AI expose your vibe in real-time.
              <br />
              <span style={{ color: '#444', fontSize: '11px' }}>No data is stored. Pure vibes only.</span>
            </p>

            {/* Loading state */}
            <div className="flex items-center justify-center gap-2">
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#ff2e63' }}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
            <p className="mt-3 text-xs" style={{ color: '#444' }}>Requesting camera access...</p>
          </div>
        )}

        {/* Corner decorations */}
        <div className="absolute -top-4 -left-4 w-6 h-6" style={{ borderTop: '2px solid #ff2e6344', borderLeft: '2px solid #ff2e6344' }} />
        <div className="absolute -top-4 -right-4 w-6 h-6" style={{ borderTop: '2px solid #ff2e6344', borderRight: '2px solid #ff2e6344' }} />
        <div className="absolute -bottom-4 -left-4 w-6 h-6" style={{ borderBottom: '2px solid #ff2e6344', borderLeft: '2px solid #ff2e6344' }} />
        <div className="absolute -bottom-4 -right-4 w-6 h-6" style={{ borderBottom: '2px solid #ff2e6344', borderRight: '2px solid #ff2e6344' }} />
      </motion.div>
    </div>
  )
}
