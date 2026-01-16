"use client"

import { useEffect } from "react"

export function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor")
    if (!cursor) return

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = e.clientX + "px"
      cursor.style.top = e.clientY + "px"
    }

    document.addEventListener("mousemove", moveCursor)

    const interactables = document.querySelectorAll("a, button, input, .project-card, [role='button']")
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.transform = "scale(3)"
        cursor.style.background = "rgba(212, 175, 55, 0.2)"
        cursor.style.border = "1px solid #D4AF37"
      })
      el.addEventListener("mouseleave", () => {
        cursor.style.transform = "scale(1)"
        cursor.style.background = "#D4AF37"
        cursor.style.border = "none"
      })
    })

    return () => {
      document.removeEventListener("mousemove", moveCursor)
    }
  }, [])

  return (
    <div
      id="custom-cursor"
      className="fixed w-5 h-5 bg-[#D4AF37] rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-150 ease-out hidden md:block"
    />
  )
}
