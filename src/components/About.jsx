/* ============================================================
   About.jsx – Pixel-perfect bento grid matching berkindev.tech
   ============================================================ */
import { useRef, useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaPython, FaJava, FaReact, FaDatabase, FaGitAlt } from 'react-icons/fa'
import {
  SiTensorflow,
  SiMongodb,
  SiSpringboot,
  SiApachespark,
  SiCplusplus,
} from 'react-icons/si'

gsap.registerPlugin(ScrollTrigger)

/* ---------- Floating Tool Icons ---------- */
const toolIcons = [
  { Icon: FaPython,       color: '#3776AB', x: 18,  y: 10 },
  { Icon: SiCplusplus,    color: '#00599C', x: 58,  y: 8  },
  { Icon: FaReact,        color: '#61DAFB', x: 35,  y: 42 },
  { Icon: SiTensorflow,   color: '#FF6F00', x: 72,  y: 52 },
  { Icon: SiMongodb,      color: '#47A248', x: 48,  y: 22 },
  { Icon: SiSpringboot,   color: '#6DB33F', x: 12,  y: 62 },
  { Icon: FaDatabase,     color: '#00d4ff', x: 62,  y: 30 },
  { Icon: SiApachespark,  color: '#E25A1C', x: 80,  y: 18 },
  { Icon: FaGitAlt,       color: '#F05032', x: 28,  y: 75 },
  { Icon: FaJava,         color: '#ED8B00', x: 50,  y: 65 },
]

function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {toolIcons.map(({ Icon, color, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{
            y: [0, -12, 0, 8, 0],
            x: [0, 4, -3, 2, 0],
            rotate: [0, 8, -6, 3, 0],
          }}
          transition={{
            duration: 5 + i * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        >
          <Icon size={28} style={{ color, opacity: 0.75, filter: `drop-shadow(0 0 6px ${color}55)` }} />
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- Globe Visual – large, right-side half-circle like reference ---------- */
function GlobeVisual() {
  return (
    <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-[220px] h-[220px] pointer-events-none">
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        {/* Outer glow circle */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(180,180,220,0.12)" strokeWidth="1" />
        <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(180,180,220,0.10)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="rgba(180,180,220,0.08)" strokeWidth="0.6" />
        {/* Latitude lines */}
        <ellipse cx="100" cy="100" rx="90" ry="30" fill="none" stroke="rgba(200,200,230,0.12)" strokeWidth="0.7" />
        <ellipse cx="100" cy="100" rx="90" ry="55" fill="none" stroke="rgba(200,200,230,0.09)" strokeWidth="0.6" />
        <ellipse cx="100" cy="100" rx="90" ry="75" fill="none" stroke="rgba(200,200,230,0.07)" strokeWidth="0.5" />
        {/* Longitude lines */}
        <ellipse cx="100" cy="100" rx="90" ry="40" fill="none" stroke="rgba(200,200,230,0.10)" strokeWidth="0.6" transform="rotate(45 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="40" fill="none" stroke="rgba(200,200,230,0.10)" strokeWidth="0.6" transform="rotate(-45 100 100)" />
        <ellipse cx="100" cy="100" rx="90" ry="40" fill="none" stroke="rgba(200,200,230,0.08)" strokeWidth="0.5" transform="rotate(90 100 100)" />
        {/* Equator line */}
        <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(200,200,230,0.08)" strokeWidth="0.5" />
        {/* Dot accent (glowing) */}
        <circle cx="145" cy="80" r="3.5" fill="rgba(200,220,255,0.6)" />
        <circle cx="145" cy="80" r="6" fill="rgba(200,220,255,0.15)" />
      </motion.svg>
    </div>
  )
}

/* ---------- Tilt Card Wrapper ---------- */
function TiltCard({ children, className, style }) {
  const cardRef = useRef(null)
  const [tiltStyle, setTiltStyle] = useState({})

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4
    setTiltStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease-out',
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease-out',
    })
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ ...style, ...tiltStyle, willChange: 'transform' }}
    >
      {children}
    </div>
  )
}

/* ---------- Copy Email Button (black pill like reference) ---------- */
function CopyEmailButton() {
  const [copied, setCopied] = useState(false)
  const email = 'shirazisohail.md@gmail.com'

  const handleCopy = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const el = document.createElement('textarea')
      el.value = email
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <motion.button
      onClick={handleCopy}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full
                 bg-[#111] border border-white/10
                 text-sm font-medium text-white
                 hover:bg-[#1a1a1a] hover:border-white/20
                 transition-all duration-300 cursor-none"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {copied ? (
          <path d="M20 6L9 17l-5-5" />
        ) : (
          <>
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </>
        )}
      </svg>
      {copied ? 'Copied!' : 'Copy Email Address'}
    </motion.button>
  )
}

/* ---------- About Section ---------- */
export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.bento-card',
        { y: 50, opacity: 0 },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-28 md:py-36">
      <div className="section-wrapper">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            About Me
          </h2>
        </div>

        {/* ===== TOP ROW: About Me (left ~47%) + What I Do / Location (right ~53%) ===== */}
        <div style={{ display: 'grid', gridTemplateColumns: '47fr 53fr', gap: '12px' }}>

          {/* LEFT: About Me (tall card – image fills top, text on dark bottom) */}
          <TiltCard
            className="bento-card relative overflow-hidden rounded-2xl border border-white/[0.08]
                       hover:border-white/[0.18] transition-colors duration-300"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Image section — top ~58% */}
            <div style={{ position: 'relative', height: '260px', flexShrink: 0, overflow: 'hidden' }}>
              <div
                style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              {/* Fade gradient at bottom of image */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 40%, #111 100%)'
              }} />
            </div>

            {/* Text section — bottom */}
            <div style={{ padding: '28px 32px 32px', background: '#111', flex: 1 }}>
              <p style={{
                fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)', marginBottom: '10px', fontWeight: 500
              }}>
                About Me
              </p>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '22px', fontWeight: 700, color: '#fff',
                marginBottom: '12px', lineHeight: 1.25
              }}>
                Hi, I'm Sohail Shirazi.
              </h3>
              <p style={{
                color: 'rgba(255,255,255,0.52)', fontSize: '13.5px',
                lineHeight: 1.8, fontWeight: 300
              }}>
                I love turning ideas into real, usable products that make people's
                lives easier. Beyond coding, I enjoy exploring new tools, sharing
                tech insights with my community, and working on research papers
                whenever I travel through new problems.
              </p>
            </div>
          </TiltCard>

          {/* RIGHT: Stacked column — What I Do (top) + Location (bottom) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

            {/* What I Do — Violet card */}
            <TiltCard
              className="bento-card relative overflow-hidden rounded-2xl"
              style={{ flex: 1, border: '1px solid rgba(139,92,246,0.35)' }}
            >
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)'
              }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.1)' }} />

              <div style={{
                position: 'relative', zIndex: 2,
                padding: '28px 32px', height: '100%',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                minHeight: '200px'
              }}>
                <div>
                  <p style={{
                    fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.65)', marginBottom: '12px', fontWeight: 500
                  }}>
                    What I Do
                  </p>
                  <h3 style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '20px', fontWeight: 700, color: '#fff',
                    marginBottom: '10px', lineHeight: 1.3
                  }}>
                    Building real-world products
                  </h3>
                  <p style={{
                    color: 'rgba(255,255,255,0.72)', fontSize: '13px', lineHeight: 1.7, fontWeight: 300
                  }}>
                    Open-source projects, experiments, and side products focused
                    on clean UX and long-term maintainability.
                  </p>
                </div>
                <a
                  href="https://github.com/imsohail07"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.85)',
                    textDecoration: 'underline', textUnderlineOffset: '4px',
                    textDecorationColor: 'rgba(255,255,255,0.35)',
                    marginTop: '20px', width: 'fit-content', cursor: 'none'
                  }}
                >
                  View GitHub →
                </a>
              </div>
            </TiltCard>

            {/* Location — Dark card with big globe */}
            <TiltCard
              className="bento-card relative overflow-hidden rounded-2xl"
              style={{ flex: 1, border: '1px solid rgba(255,255,255,0.07)', background: '#151520', minHeight: '160px' }}
            >
              <GlobeVisual />

              <div style={{
                position: 'relative', zIndex: 2,
                padding: '24px 32px', height: '100%',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
                <p style={{
                  fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.35)', fontWeight: 500
                }}>
                  Location
                </p>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '15px' }}>📍</span>
                    <h3 style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '22px', fontWeight: 700, color: '#fff'
                    }}>
                      Hyderabad, India
                    </h3>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{
                      fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
                      padding: '4px 10px', borderRadius: '6px',
                      background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.45)', fontWeight: 500
                    }}>
                      UTC+5:30
                    </span>
                    <span style={{
                      fontSize: '11px',
                      padding: '4px 10px', borderRadius: '6px',
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(255,255,255,0.45)', fontWeight: 400
                    }}>
                      Available 9am – 6pm
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>

          </div>
        </div>

        {/* ===== BOTTOM ROW: Let's Connect (left ~38%) + Tech Stack (right ~62%) ===== */}
        <div style={{ display: 'grid', gridTemplateColumns: '38fr 62fr', gap: '12px', marginTop: '12px' }}>

          {/* Let's Connect — Dark violet card */}
          <TiltCard
            className="bento-card relative overflow-hidden rounded-2xl"
            style={{ border: '1px solid rgba(139,92,246,0.2)' }}
          >
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(145deg, #1c1535 0%, #1e1245 50%, #160f30 100%)'
            }} />

            <div style={{
              position: 'relative', zIndex: 2,
              padding: '36px 32px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', gap: '18px', minHeight: '240px', height: '100%'
            }}>
              <p style={{
                fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'rgba(139,92,246,0.9)', fontWeight: 500
              }}>
                Let's Connect
              </p>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '20px', fontWeight: 700, color: '#fff',
                lineHeight: 1.4, margin: 0
              }}>
                Do you want to start a<br />project together?
              </h3>
              <CopyEmailButton />
              <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '11px', lineHeight: 1.6, margin: 0 }}>
                or email me at<br />
                <span style={{ color: 'rgba(255,255,255,0.48)' }}>shirazisohail.md@gmail.com</span>
              </p>
            </div>
          </TiltCard>

          {/* Tech Stack — Dark card, icons left / text right */}
          <TiltCard
            className="bento-card relative overflow-hidden rounded-2xl"
            style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#111', position: 'relative' }}
          >
            {/* Floating icons — left 50% */}
            <div style={{ position: 'absolute', inset: 0, width: '50%' }}>
              <FloatingIcons />
            </div>

            {/* Text — right 50% */}
            <div style={{
              position: 'relative', zIndex: 2,
              marginLeft: 'auto', width: '50%',
              padding: '36px 32px 36px 12px',
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              minHeight: '240px', height: '100%'
            }}>
              <p style={{
                fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)', marginBottom: '10px', fontWeight: 500
              }}>
                Tech Stack
              </p>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '20px', fontWeight: 700, color: '#fff',
                marginBottom: '10px', lineHeight: 1.3
              }}>
                Tools I work with
              </h3>
              <p style={{
                color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.7, fontWeight: 300
              }}>
                A focused set of modern languages, frameworks, and tools —
                chosen for performance, clarity, and long-term maintainability.
              </p>
            </div>
          </TiltCard>

        </div>

      </div>
    </section>
  )
}
