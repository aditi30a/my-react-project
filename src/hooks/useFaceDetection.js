import { useEffect, useRef, useState, useCallback } from 'react'
import * as faceapi from 'face-api.js'

const MODELS_URL = 'https://justadudewhohacks.github.io/face-api.js/models'
const DETECTION_INTERVAL = 300 // ms

export function useFaceDetection(videoRef, isActive) {
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [modelError, setModelError] = useState(null)
  const [faceBox, setFaceBox] = useState(null)
  const [faceDetected, setFaceDetected] = useState(false)
  const intervalRef = useRef(null)
  const isLoadingRef = useRef(false)

  // Load models
  useEffect(() => {
    if (isLoadingRef.current) return
    isLoadingRef.current = true

    async function loadModels() {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODELS_URL)
        setModelsLoaded(true)
      } catch (err) {
        console.error('Model load error:', err)
        setModelError('Failed to load face detection models. Check your internet connection.')
      }
    }

    loadModels()
  }, [])

  // Detection loop
  const startDetection = useCallback(() => {
    if (!modelsLoaded || !videoRef.current) return

    const detect = async () => {
      const video = videoRef.current
      if (!video || video.readyState < 2) return

      try {
        const detection = await faceapi.detectSingleFace(
          video,
          new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 })
        )

        if (detection) {
          const { x, y, width, height } = detection.box
          const vw = video.videoWidth
          const vh = video.videoHeight
          const displayW = video.offsetWidth
          const displayH = video.offsetHeight

          // Scale to display dimensions, accounting for object-fit: cover
          const videoAspect = vw / vh
          const displayAspect = displayW / displayH
          let scaleX, scaleY, offsetX = 0, offsetY = 0

          if (videoAspect > displayAspect) {
            scaleY = displayH / vh
            scaleX = scaleY
            offsetX = (displayW - vw * scaleX) / 2
          } else {
            scaleX = displayW / vw
            scaleY = scaleX
            offsetY = (displayH - vh * scaleY) / 2
          }

          // Mirror x for selfie camera
          const mirroredX = vw - x - width
          setFaceBox({
            x: mirroredX * scaleX + offsetX,
            y: y * scaleY + offsetY,
            width: width * scaleX,
            height: height * scaleY,
            // Also store normalized values for flag placement
            norm: {
              x: (mirroredX * scaleX + offsetX) / displayW,
              y: (y * scaleY + offsetY) / displayH,
              w: (width * scaleX) / displayW,
              h: (height * scaleY) / displayH,
            }
          })
          setFaceDetected(true)
        } else {
          setFaceDetected(false)
          setFaceBox(null)
        }
      } catch (e) {
        // silent fail on individual frames
      }
    }

    detect()
    intervalRef.current = setInterval(detect, DETECTION_INTERVAL)
  }, [modelsLoaded, videoRef])

  const stopDetection = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    if (isActive && modelsLoaded) {
      startDetection()
    } else {
      stopDetection()
    }
    return stopDetection
  }, [isActive, modelsLoaded, startDetection, stopDetection])

  return { modelsLoaded, modelError, faceBox, faceDetected }
}
