/* ============================================================
   Hero.jsx – Landing Section (berkindev.tech style)
   Left: Greeting + name single line, two-line tagline.
   Right: Animated rainbow ribbon (RibbonScene).
   ============================================================ */
import { motion } from 'framer-motion'
import { Suspense } from 'react'
// motion is used for animated elements below
import RibbonScene from '../three/RibbonScene'

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      <div className="section-wrapper w-full hero-container">
        <div className="hero-layout" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px',
          flexWrap: 'wrap',
          width: '100%',
        }}>
          {/* ============ LEFT: Text ============ */}
          <div className="hero-text" style={{ flex: '1 1 300px', maxWidth: '560px' }}>

            {/* "Hi, I'm Sohail." — single line */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontSize: 'clamp(14px, 2vw, 18px)',
                color: 'rgba(255,255,255,0.55)',
                marginBottom: '12px',
                fontWeight: 300,
                letterSpacing: '0.01em',
              }}
            >
              Hi, I'm{' '}
              <span style={{ color: '#fff', fontWeight: 700 }}>Sohail.</span>
            </motion.p>

            {/* "Exploring the Power of" */}
            <motion.p
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              style={{
                fontSize: 'clamp(28px, 5vw, 52px)',
                color: 'rgba(255,255,255,0.45)',
                fontWeight: 300,
                lineHeight: 1.15,
                margin: 0,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Exploring the{' '}
              <span style={{ color: '#fff', fontWeight: 700 }}>Power of</span>
            </motion.p>

            {/* "Data & Artificial Intelligence." */}
            <motion.p
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              style={{
                fontSize: 'clamp(28px, 5vw, 52px)',
                color: 'rgba(255,255,255,0.45)',
                fontWeight: 300,
                lineHeight: 1.15,
                margin: 0,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Data & Artificial Intelligence.
            </motion.p>

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                marginTop: '32px',
              }}
            >
              <span style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: '#00d4ff',
                boxShadow: '0 0 10px #00d4ff',
                display: 'inline-block',
                animation: 'pulse 2s infinite',
              }} />
              <span style={{
                fontSize: '11px', letterSpacing: '0.18em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)',
                fontWeight: 500,
              }}>
                AI &amp; Data Engineering Enthusiast
              </span>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              style={{ display: 'flex', gap: '14px', marginTop: '36px', flexWrap: 'wrap' }}
            >
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  padding: '12px 26px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                  border: 'none', color: '#fff',
                  fontSize: '13px', fontWeight: 600,
                  cursor: 'none', letterSpacing: '0.02em',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.target.style.opacity = '0.85'}
                onMouseLeave={e => e.target.style.opacity = '1'}
              >
                View Projects
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  padding: '12px 26px', borderRadius: '10px',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.55)',
                  fontSize: '13px', fontWeight: 500,
                  cursor: 'none', letterSpacing: '0.02em',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.borderColor = 'rgba(255,255,255,0.3)'; e.target.style.color = 'rgba(255,255,255,0.85)' }}
                onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.color = 'rgba(255,255,255,0.55)' }}
              >
                Contact Me
              </button>
            </motion.div>
          </div>

          {/* ============ RIGHT: Rainbow Ribbon ============ */}
          <motion.div
            className="hero-ribbon"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.3 }}
            style={{
              flex: '1 1 340px',
              height: 'clamp(480px, 80vh, 680px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              zIndex: 0,
            }}
          >
            <Suspense fallback={null}>
              <RibbonScene />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <div style={{
          width: '1px', height: '48px',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)',
        }} />
      </motion.div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .hero-layout {
            flex-direction: column !important;
            text-align: center !important;
            gap: 20px !important;
            margin-top: 40px !important;
          }
          .hero-text {
            min-width: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            z-index: 10 !important;
          }
          .hero-ribbon {
            min-width: 100% !important;
            height: 440px !important;
            margin-top: -60px !important;
            pointer-events: none;
          }
        }
      `}</style>
    </section>
  )
}


