"use client"

import { useEffect, useRef } from "react"

interface Dot {
  id: number
  x: number
  y: number
  originalX: number
  originalY: number
  color: string
  size: number
}

const pastelColors = [
  '#40e0d0',
  '#71f0f4',
  '#7bceea',
  '#9bc7fd',
  '#e50bde',
  '#e205ff',
  '#77208b',
  '#800080'
];

export const InteractiveDots = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotsRef = useRef<Dot[]>([])
  const mousePos = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(null)

  // Initialize dots and start animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight

      // Reinitialize dots on resize
      const dotCount = Math.floor((window.innerWidth * window.innerHeight) / 5000)
      const newDots: Dot[] = []

      for (let i = 0; i < dotCount; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        newDots.push({
          id: i,
          x,
          y,
          originalX: x,
          originalY: y,
          color: pastelColors[Math.floor(Math.random() * pastelColors.length)],
          size: Math.random() * 2 + 1,
        })
      }

      dotsRef.current = newDots
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update dots positions
      dotsRef.current = dotsRef.current.map((dot) => {
        const dx = mousePos.current.x - dot.x
        const dy = mousePos.current.y - dot.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 150

        let newX = dot.x
        let newY = dot.y

        if (distance < maxDistance && distance > 0) {
          // Attract towards mouse
          const force = (maxDistance - distance) / maxDistance
          const attraction = force * 0.05
          newX += dx * attraction
          newY += dy * attraction
        } else {
          // Slowly return to original position
          const returnForce = 0.02
          newX += (dot.originalX - dot.x) * returnForce
          newY += (dot.originalY - dot.y) * returnForce
        }

        return { ...dot, x: newX, y: newY }
      })

      // Draw dots
      dotsRef.current.forEach((dot) => {
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)
        ctx.fillStyle = dot.color
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />
    
  )
}
