/* ============================================================
   Navbar.jsx – Responsive Fixed Navigation
   Adapts gap/spacing at all zoom levels. Mobile hamburger
   shows below md breakpoint.
   ============================================================ */
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '0 clamp(16px, 3vw, 40px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '64px',
      }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            background: 'none', border: 'none', color: '#fff',
            fontWeight: 700, fontSize: 'clamp(16px, 2vw, 20px)',
            fontFamily: "'Space Grotesk', sans-serif",
            cursor: 'none', letterSpacing: '-0.02em',
            flexShrink: 0,
          }}
        >
          Sohail.
        </button>

        {/* Desktop links — hidden on small viewports via CSS media query */}
        <ul style={{
          display: 'flex', alignItems: 'center',
          gap: 'clamp(16px, 2.5vw, 32px)',
          listStyle: 'none', margin: 0, padding: 0,
        }}
          className="nav-desktop-links"
        >
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                style={{
                  background: 'none', border: 'none',
                  fontSize: '13px', fontWeight: 500,
                  color: 'rgba(255,255,255,0.5)',
                  cursor: 'none', letterSpacing: '0.03em',
                  transition: 'color 0.2s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="nav-mobile-toggle"
          aria-label="Toggle menu"
          style={{
            background: 'none', border: 'none',
            color: 'rgba(255,255,255,0.6)', cursor: 'none',
            display: 'none', /* shown via CSS below md */
            padding: '4px',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen
              ? <path d="M6 18L18 6M6 6l12 12" />
              : <path d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="nav-mobile-dropdown"
            style={{
              background: 'rgba(10,10,10,0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              overflow: 'hidden',
            }}
          >
            <ul style={{
              display: 'flex', flexDirection: 'column', gap: '4px',
              padding: '12px 24px 16px', listStyle: 'none', margin: 0,
            }}>
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    style={{
                      background: 'none', border: 'none',
                      fontSize: '14px', fontWeight: 500,
                      color: 'rgba(255,255,255,0.5)',
                      cursor: 'none', width: '100%', textAlign: 'left',
                      padding: '8px 0', transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.target.style.color = '#fff'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive CSS for nav */}
      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-links { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile-dropdown { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
