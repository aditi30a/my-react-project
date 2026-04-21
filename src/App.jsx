import React, { useState, useRef, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'

import { useCamera } from './hooks/useCamera'
import { useFaceDetection } from './hooks/useFaceDetection'
import { useClaudeAPI } from './hooks/useClaudeAPI'

import CameraFeed from './components/CameraFeed'
import FaceOverlay from './components/FaceOverlay'
import RedFlagAnimation from './components/RedFlagAnimation'
import ResultPanel from './components/ResultPanel'
import TopBar from './components/TopBar'
import BottomControls from './components/BottomControls'
import PermissionScreen from './components/PermissionScreen'

export default function App() {
  const [appState, setAppState] = useState('init')
  const [isBrutal, setIsBrutal] = useState(false)
  const [flags, setFlags] = useState([])
  const [frozenFaceBox, setFrozenFaceBox] = useState(null)
  const [scanStage, setScanStage] = useState(0)
  const scanStageRef = useRef(null)
  const containerRef = useRef(null)

  const { videoRef, cameraReady, cameraError, startCamera, captureFrame } = useCamera()
  const { modelsLoaded, modelError, faceBox, faceDetected } = useFaceDetection(
    videoRef,
    appState === 'live' && cameraReady
  )
  const { generateFlags, isGenerating, error: apiError } = useClaudeAPI()

  useEffect(() => {
    startCamera()
  }, [])

  useEffect(() => {
    if (cameraReady) {
      setAppState('live')
    }
  }, [cameraReady])

  useEffect(() => {
    if (appState === 'scanning') {
      setScanStage(0)
      scanStageRef.current = setInterval(() => {
        setScanStage(s => s + 1)
      }, 1200)
    } else {
      if (scanStageRef.current) {
        clearInterval(scanStageRef.current)
        scanStageRef.current = null
      }
    }
    return () => {
      if (scanStageRef.current) clearInterval(scanStageRef.current)
    }
  }, [appState])

  const handleScan = useCallback(async () => {
    if (!faceDetected || appState !== 'live') return

    setFrozenFaceBox(faceBox)
    setAppState('scanning')

    try {
      const frame = captureFrame()
      if (!frame) throw new Error('Failed to capture frame')

      const result = await generateFlags(frame, isBrutal)
      setFlags(result)
      setAppState('result')
    } catch (err) {
      console.error('Scan failed:', err)
      setAppState('live')
    }
  }, [faceDetected, appState, faceBox, captureFrame, generateFlags, isBrutal])

  const handleRescan = useCallback(() => {
    setFlags([])
    setFrozenFaceBox(null)
    setAppState('live')
  }, [])

  const handleRetryCamera = useCallback(() => {
    startCamera()
  }, [startCamera])

  const isFrozen = appState === 'scanning' || appState === 'result'
  const currentFaceBox = isFrozen ? frozenFaceBox : faceBox
  const showFlags = appState === 'result' && flags.length > 0

  const showPermission = !cameraReady && cameraError

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-black select-none"
      style={{ touchAction: 'none' }}
    >
      {showPermission ? (
        <PermissionScreen error={cameraError || modelError} onRetry={handleRetryCamera} />
      ) : (
        <>

          {/* 🔥 BACKGROUND GRID */}
          <div className="grid-bg" />

          {/* 🔥 DARK OVERLAY */}
          <div className="dark-overlay" />

          {/* 🔥 SCAN LINE ONLY DURING SCAN */}
         <div className="scan-line" />

          {/* Camera layer */}
          <CameraFeed
            videoRef={videoRef}
            cameraReady={cameraReady}
            frozen={isFrozen}
          />

          {/* Face bounding box */}
          <FaceOverlay
            faceBox={currentFaceBox}
            faceDetected={isFrozen ? true : faceDetected}
            appState={appState}
          />

          {/* Red flag animations */}
          <RedFlagAnimation
            flags={flags}
            faceBox={currentFaceBox}
            containerRef={containerRef}
            show={showFlags}
          />

          {/* Top bar */}
          <TopBar
            isBrutal={isBrutal}
            onToggleBrutal={() => setIsBrutal(b => !b)}
            appState={appState}
            faceDetected={faceDetected}
            modelsLoaded={modelsLoaded}
          />

          <AnimatePresence>
            {appState !== 'result' && (
              <BottomControls
                appState={appState}
                faceDetected={faceDetected}
                onScan={handleScan}
                scanStage={scanStage}
                error={apiError}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {appState === 'result' && (
              <ResultPanel
                flags={flags}
                onRescan={handleRescan}
                isBrutal={isBrutal}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}