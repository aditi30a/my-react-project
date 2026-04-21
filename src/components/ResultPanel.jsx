import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ResultPanel({ flags, onRescan, isBrutal }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const text = `got fully exposed by AI 🚩💀\n\nmy red flags:\n${flags.map((f, i) => `${i + 1}. ${f}`).join('\n')}\n\n#RedFlagDetector #VibeCheck #AIExposed`
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    })
  }

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-30"
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.3 }}
    >
      <div
        className="mx-3 mb-4 rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(8, 0, 0, 0.88)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          border: '1px solid rgba(255,46,99,0.25)',
          boxShadow: '0 -8px 40px rgba(255,46,99,0.15), 0 0 0 1px rgba(255,255,255,0.04)',
        }}
      >
        {/* Header */}
        <div
          className="px-4 pt-4 pb-3 flex items-center justify-between"
          style={{ borderBottom: '1px solid rgba(255,46,99,0.12)' }}
        >
          <div>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: '18px' }}>🚩</span>
              <span
                className="font-display tracking-wider"
                style={{ color: '#ff2e63', fontSize: '18px', letterSpacing: '0.08em' }}
              >
                {flags.length} RED FLAGS FOUND
              </span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: '#666' }}>
              {isBrutal ? '💀 brutal mode • entertainment only' : '😂 funny mode • entertainment only'}
            </p>
          </div>
          <motion.button
            onClick={onRescan}
            className="text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#aaa',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Rescan ↻
          </motion.button>
        </div>

        {/* Flags list */}
        <div className="px-4 py-3 flex flex-col gap-2 max-h-52 overflow-y-auto">
          {flags.map((flag, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-2.5 rounded-xl px-3 py-2"
              style={{
                background: 'rgba(255,46,99,0.07)',
                border: '1px solid rgba(255,46,99,0.15)',
              }}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
            >
              <span className="text-sm mt-0.5 flex-shrink-0">🚩</span>
              <span className="text-sm leading-snug" style={{ color: '#ffc0cc', fontWeight: 500 }}>
                {flag}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div
          className="px-4 pb-4 pt-2 flex gap-2"
          style={{ borderTop: '1px solid rgba(255,46,99,0.1)' }}
        >
          <motion.button
            onClick={handleCopy}
            className="flex-1 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
            style={{
              background: copied ? 'rgba(0,255,120,0.12)' : 'rgba(255,46,99,0.12)',
              border: `1px solid ${copied ? 'rgba(0,255,120,0.3)' : 'rgba(255,46,99,0.3)'}`,
              color: copied ? '#00ff88' : '#ff6688',
              transition: 'all 0.3s',
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {copied ? '✓ Copied!' : '📋 Copy Caption'}
          </motion.button>

          <motion.button
            onClick={onRescan}
            className="flex-1 py-2.5 rounded-xl font-bold text-sm text-white btn-scan"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            🔄 Scan Again
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
