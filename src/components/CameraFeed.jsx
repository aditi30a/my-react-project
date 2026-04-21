import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CameraFeed({ videoRef, cameraReady, frozen }) {
  return (
    <div className="absolute inset-0 bg-black">
      {/* Live video */}
      <video
        ref={videoRef}
        className={`mirrored w-full h-full object-cover transition-all duration-300 ${frozen ? 'brightness-75' : ''}`}
        autoPlay
        playsInline
        muted
      />

      {/* VHS scan lines overlay */}
      <div className="absolute inset-0 vhs-lines pointer-events-none" />

      {/* Noise grain */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Scan sweep — only when live */}
      <AnimatePresence>
        {cameraReady && !frozen && (
          <motion.div
            key="sweep"
            className="absolute inset-x-0 h-1/3 scan-sweep pointer-events-none"
            initial={{ top: '-33%' }}
            animate={{ top: '133%' }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', repeatDelay: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.65) 100%)',
        }}
      />

      {/* Freeze flash effect */}
      <AnimatePresence>
        {frozen && (
          <motion.div
            key="freeze-flash"
            className="absolute inset-0 bg-white pointer-events-none"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>

      {/* Corner decorations */}
      {cameraReady && (
        <>
          <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-red-neon opacity-60" style={{ borderColor: '#ff2e63' }} />
          <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 opacity-60" style={{ borderColor: '#ff2e63' }} />
          <div className="absolute bottom-28 left-4 w-5 h-5 border-b-2 border-l-2 opacity-60" style={{ borderColor: '#ff2e63' }} />
          <div className="absolute bottom-28 right-4 w-5 h-5 border-b-2 border-r-2 opacity-60" style={{ borderColor: '#ff2e63' }} />
        </>
      )}
    </div>
  )
}
