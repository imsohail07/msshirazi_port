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

gsap.registerPlugin(ScrollTrigger)

/* ---------- Custom Glowing Cursor ---------- */
function GlowCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${e.clientX}px`
        trailRef.current.style.top = `${e.clientY}px`
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white mix-blend-difference hidden md:block"
      />
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full hidden md:block"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)',
          transition: 'left 0.12s ease-out, top 0.12s ease-out',
        }}
      />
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
    </>
  )
}

export default App
