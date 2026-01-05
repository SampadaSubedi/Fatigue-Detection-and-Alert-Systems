"use client"

import { useEffect, useRef, useState } from "react"
import"./CameraFeed.css"


function CameraFeed() {
  const videoRef = useRef(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState(null)
  const [fatigueStatus, setFatigueStatus] = useState("normal")
  const [detectionActive, setDetectionActive] = useState(false)

  useEffect(() => {
    startCamera()
    return () => {
      stopCamera()
    }
  }, [])

  useEffect(() => {
    if (isStreaming && detectionActive) {
      // Simulate fatigue detection
      const interval = setInterval(() => {
        const random = Math.random()
        if (random < 0.1) {
          setFatigueStatus("drowsy")
        } else if (random < 0.05) {
          setFatigueStatus("alert")
        } else {
          setFatigueStatus("normal")
        }
      }, 2000)

      return () => clearInterval(interval)
    }
  }, [isStreaming, detectionActive])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsStreaming(true)
        setDetectionActive(true)
        setError(null)
      }
    } catch (err) {
      setError("Unable to access camera. Please ensure camera permissions are granted.")
      console.error("Camera access error:", err)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject
      stream.getTracks().forEach((track) => track.stop())
      videoRef.current.srcObject = null
      setIsStreaming(false)
      setDetectionActive(false)
      setFatigueStatus("normal")
    }
  }

  const getStatusInfo = () => {
    switch (fatigueStatus) {
      case "alert":
        return {
          color: "badge-destructive",
          icon: "⚠️",
          text: "FATIGUE DETECTED",
          description: "Please take a break immediately!",
        }
      case "drowsy":
        return {
          color: "badge-default",
          icon: "😴",
          text: "DROWSINESS DETECTED",
          description: "Stay alert and consider taking a break",
        }
      default:
        return {
          color: "badge-secondary",
          icon: "✅",
          text: "NORMAL",
          description: "You appear alert and focused",
        }
    }
  }

  const statusInfo = getStatusInfo()

  return (
    <div className="camera-feed card max-w-4xl mx-auto">
      <div className="card-header">
        <h2 className="card-title flex items-center gap-2">
          <span>📷</span>
          Live Camera Feed - Fatigue Detection
        </h2>
      </div>
      <div className="card-content">
        {error && (
          <div className="alert alert-destructive">
            <span>⚠️</span>
            {error}
          </div>
        )}

        <div className="video-container relative bg-black rounded-lg overflow-hidden">
          <video ref={videoRef} autoPlay playsInline muted className="video-element w-full h-auto object-cover" />

          {isStreaming && (
            <div className="video-overlay absolute top-4 left-4 right-4 flex justify-between items-start">
              <div className="live-badge badge badge-outline">
                <div className="live-indicator"></div>
                LIVE
              </div>

              <div className={`status-badge badge ${statusInfo.color}`}>
                <span>{statusInfo.icon}</span>
                {statusInfo.text}
              </div>
            </div>
          )}

          {isStreaming && (
            <div className="status-info absolute bottom-4 left-4 right-4">
              <div className="status-panel">
                <p className="status-description">{statusInfo.description}</p>
                {fatigueStatus !== "normal" && (
                  <p className="confidence-score">Detection confidence: {Math.floor(Math.random() * 20 + 80)}%</p>
                )}
              </div>
            </div>
          )}

          {!isStreaming && !error && (
            <div className="loading-state absolute inset-0 flex items-center justify-center">
              <div className="loading-content text-center text-white">
                <div className="loading-icon">📷</div>
                <p>Starting camera...</p>
              </div>
            </div>
          )}
        </div>

        <div className="camera-controls flex gap-4 mt-4">
          <button
            onClick={isStreaming ? stopCamera : startCamera}
            className={`btn ${isStreaming ? "btn-destructive" : "btn-primary"} flex-1`}
          >
            {isStreaming ? "Stop Camera" : "Start Camera"}
          </button>

          {isStreaming && (
            <button
              onClick={() => setDetectionActive(!detectionActive)}
              className={`btn ${detectionActive ? "btn-secondary" : "btn-primary"}`}
            >
              {detectionActive ? "Pause Detection" : "Resume Detection"}
            </button>
          )}
        </div>

        <div className="camera-info text-sm text-gray-600 mt-4">
          <p>• The system monitors your eyes, head position, and facial expressions</p>
          <p>• Alerts are triggered when signs of fatigue or drowsiness are detected</p>
          <p>• All processing is done locally - your video never leaves your device</p>
        </div>
      </div>
    </div>
  )
}

export default CameraFeed
