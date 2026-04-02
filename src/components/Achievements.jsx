/* ============================================================
   Achievements.jsx – Premium stats section
   Large animated counters with icon, label and accent glow.
   ============================================================ */
import { useRef, useEffect } from 'react'
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const achievements = [
  {
    label: 'Research Papers',
    value: 2,
    suffix: '+',
    accent: '#00d4ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M9 12h6M9 16h6M5 20h14a2 2 0 002-2V8l-5-5H5a2 2 0 00-2 2v13a2 2 0 002 2z" />
      </svg>
    ),
    desc: 'Published in deep learning & agriculture',
  },
  {
    label: 'Certifications',
    value: 10,
    suffix: '+',
    accent: '#8b5cf6',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    desc: 'AWS, Google, Coursera & more',
  },
  {
    label: 'Projects Built',
    value: 12,
    suffix: '+',
    accent: '#00d4ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    desc: 'Full-stack, ML & data projects',
  },
  {
    label: 'Technologies',
    value: 20,
    suffix: '+',
    accent: '#8b5cf6',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    desc: 'Languages, frameworks & tools',
  },
]

function Counter({ value, suffix, inView, accent }) {
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { stiffness: 60, damping: 25 })
  const displayRef = useRef(null)

  useEffect(() => {
    if (inView) animate(motionValue, value, { duration: 2.2, ease: 'easeOut' })
  }, [inView, value, motionValue])

  useEffect(() => {
    const unsub = springValue.on('change', (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.round(latest) + suffix
      }
    })
    return unsub
  }, [springValue, suffix])

  return (
    <span
      ref={displayRef}
      style={{
        fontSize: 'clamp(40px, 6vw, 56px)',
        fontWeight: 800,
        fontFamily: "'Space Grotesk', sans-serif",
        background: `linear-gradient(135deg, ${accent}, #ffffff88)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1,
      }}
    >
      0{suffix}
    </span>
  )
}

export default function Achievements() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.achievement-card',
        { y: 50, opacity: 0 },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="achievements" ref={sectionRef} style={{ padding: '100px 0' }}>
      <div className="section-wrapper">
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{
            fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)', marginBottom: '12px', fontWeight: 500,
          }}>
            04 / Achievements
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, color: '#fff',
          }}>
            By the{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Numbers
            </span>
          </h2>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}>
          {achievements.map((item) => (
            <motion.div
              key={item.label}
              className="achievement-card"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '18px',
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${item.accent}33`
                e.currentTarget.style.boxShadow = `0 0 48px ${item.accent}15`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Top glow line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: `linear-gradient(90deg, transparent, ${item.accent}88, transparent)`,
              }} />

              {/* Corner radial glow */}
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: '120px', height: '120px',
                background: `radial-gradient(circle at bottom right, ${item.accent}12, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* Icon */}
              <div style={{
                width: '42px', height: '42px', borderRadius: '10px',
                background: `${item.accent}15`,
                border: `1px solid ${item.accent}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: item.accent,
              }}>
                {item.icon}
              </div>

              {/* Counter */}
              <Counter value={item.value} suffix={item.suffix} inView={isInView} accent={item.accent} />

              {/* Label + desc */}
              <div>
                <p style={{
                  fontSize: '13px', fontWeight: 600,
                  color: 'rgba(255,255,255,0.75)',
                  marginBottom: '4px',
                  textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '11px',
                }}>
                  {item.label}
                </p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
