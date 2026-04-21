import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SCAN_STAGES = [
  'Freezing frame...',
  'Reading your vibe...',
  'Consulting the AI oracle...',
  'Counting red flags...',
  'Almost done exposing you...',
]

export default function BottomControls({ appState, faceDetected, onScan, scanStage, error }) {
  const isLive = appState === 'live'
  const isScanning = appState === 'scanning'
  const isResult = appState === 'result'

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-30 px-4 pb-6 flex flex-col items-center gap-3"
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
      style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
        paddingTop: '50px',
      }}
    >
      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            className="w-full max-w-xs text-center px-4 py-2 rounded-xl text-xs"
            style={{ background: 'rgba(255,46,99,0.15)', border: '1px solid rgba(255,46,99,0.3)', color: '#ff9999' }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            ⚠ {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scanning stage text */}
      <AnimatePresence mode="wait">
        {isScanning && (
          <motion.div
            key={scanStage}
            className="text-center"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm font-medium" style={{ color: '#ff9999' }}>
              {SCAN_STAGES[scanStage % SCAN_STAGES.length]}
            </p>
            <div className="flex items-center justify-center gap-1 mt-1">
              {[0, 1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="w-1 h-1 rounded-full"
                  style={{ background: '#ff2e63' }}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.18 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {isLive && !faceDetected && (
          <motion.p
            key="no-face"
            className="text-xs text-center"
            style={{ color: '#555' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Position your face in frame 👆
          </motion.p>
        )}
      </AnimatePresence>

      {/* Main scan button */}
      <AnimatePresence>
        {!isResult && (
          <motion.button
            onClick={onScan}
            disabled={!faceDetected || isScanning}
            className="btn-scan relative w-full max-w-xs h-14 rounded-2xl text-white font-bold text-lg overflow-hidden"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.03em' }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileTap={faceDetected && !isScanning ? { scale: 0.96 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            {/* Shimmer */}
            {!isScanning && faceDetected && (
              <div
                className="absolute inset-0 shimmer-btn pointer-events-none"
                style={{
                  backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                }}
              />
            )}

            <span className="relative z-10">
              {isScanning ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ display: 'inline-block' }}
                  >
                    ⚙
                  </motion.span>
                  Analyzing...
                </span>
              ) : (
                '🚨 Scan My Vibe'
              )}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Entertainment disclaimer */}
      {isLive && (
        <p className="text-center" style={{ fontSize: '9px', color: '#333', letterSpacing: '0.05em' }}>
          FOR ENTERTAINMENT ONLY · NO REAL JUDGMENTS
        </p>
      )}
    </motion.div>
  )
}
