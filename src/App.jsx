/* ============================================================
   App.jsx – Root Component
   Orchestrates all sections, Lenis smooth scrolling, custom
   glowing cursor, and the scroll progress indicator.
   ============================================================ */
import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import BackgroundScene from './three/BackgroundScene'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Chatbot from './components/Chatbot'

gsap.registerPlugin(ScrollTrigger)

/* ---------- Professional Animated Cursor ---------- */
function GlowCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${e.clientX}px`
        ringRef.current.style.top = `${e.clientY}px`
      }
    }

    const handleMouseOver = (e) => {
      // Check if hovering over clickable elements
      if (e.target.closest('a, button, input, textarea, .project-card')) {
        ringRef.current?.classList.add('cursor-hover')
        cursorRef.current?.classList.add('cursor-hover')
      } else {
        ringRef.current?.classList.remove('cursor-hover')
        cursorRef.current?.classList.remove('cursor-hover')
      }
    }

    const handleMouseDown = () => ringRef.current?.classList.add('cursor-active')
    const handleMouseUp = () => ringRef.current?.classList.remove('cursor-active')

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <>
      <style>{`
        .prof-cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #fff;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: opacity 0.2s ease, width 0.2s, height 0.2s;
          mix-blend-mode: difference;
        }
        .prof-cursor-ring {
          position: fixed;
          top: 0; left: 0;
          width: 32px; height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.4);
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: left 0.15s ease-out, top 0.15s ease-out, width 0.2s ease, height 0.2s ease, background 0.2s ease, border-color 0.2s ease, transform 0.1s ease;
        }
        
        .prof-cursor-dot.cursor-hover {
          opacity: 0;
        }
        .prof-cursor-ring.cursor-hover {
          width: 48px; height: 48px;
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(2px);
          transform: translate(-50%, -50%) scale(1.05);
        }
        .prof-cursor-ring.cursor-active {
          transform: translate(-50%, -50%) scale(0.85);
          background: rgba(255, 255, 255, 0.15);
        }
        
        @media (max-width: 768px) {
          .prof-cursor-dot, .prof-cursor-ring { display: none !important; }
        }
      `}</style>
      <div ref={cursorRef} className="prof-cursor-dot hidden md:block" />
      <div ref={ringRef} className="prof-cursor-ring hidden md:block" />
    </>
  )
}

/* ---------- Scroll Progress Bar ---------- */
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[9999]">
      <div
        className="h-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-violet)]"
        style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
      />
    </div>
  )
}

/* ---------- Section Spacer ---------- */
function SectionSpacer() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
    </div>
  )
}

/* ---------- Main App ---------- */
function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <GlowCursor />
      <ScrollProgress />
      <BackgroundScene />
      <Navbar />

      <main>
        <Hero />
        <SectionSpacer />
        <About />
        <SectionSpacer />
        <Skills />
        <SectionSpacer />
        <Projects />
        <SectionSpacer />
        <Achievements />
        <SectionSpacer />
        <Contact />
      </main>

      <Chatbot />
    </>
  )
}

export default App
