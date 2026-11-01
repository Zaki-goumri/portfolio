"use client"

import { useEffect, useRef, useState } from "react"
import { Shuriken } from "./icons"

const VIDEO_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/videoplayback-N2WqX6k7Z61oAwOWQdF7IaI6RlOg8s.mp4"

export function MemeBounce() {
  const [pos, setPos] = useState({ x: 50, y: 120 })
  const vel = useRef({ x: 2, y: 1.5 })
  const [showVideo, setShowVideo] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setPos((p) => {
        let x = p.x + vel.current.x
        let y = p.y + vel.current.y
        if (x <= 0 || x >= window.innerWidth - 30) {
          vel.current.x *= -1
          x = Math.max(0, Math.min(x, window.innerWidth - 30))
        }
        if (y <= 0 || y >= window.innerHeight - 30) {
          vel.current.y *= -1
          y = Math.max(0, Math.min(y, window.innerHeight - 30))
        }
        return { x, y }
      })
    }, 16)
    return () => clearInterval(id)
  }, [])

  const open = () => {
    setShowVideo(true)
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.volume = 1
        videoRef.current.play()
      }
    }, 100)
  }

  const close = () => {
    setShowVideo(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Catch the shuriken"
        className="fixed w-[30px] h-[30px] cursor-pointer z-30 drop-shadow-[0_0_6px_rgba(235,20,61,0.7)]"
        style={{ left: pos.x, top: pos.y }}
        onClick={open}
      >
        <Shuriken className="w-full h-full spin-fast" />
      </button>
      {showVideo && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[9999]" onClick={close}>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <video
              ref={videoRef}
              className="max-w-full max-h-full"
              controls
              autoPlay
              onClick={(e) => e.stopPropagation()}
            >
              <source src={VIDEO_URL} type="video/mp4" />
            </video>
            <button
              onClick={close}
              className="absolute top-4 right-4 text-paper-400 text-2xl bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  )
}
