/* ============================================================
   Contact.jsx – "Let's Talk" section matching berkindev reference
   Dark starfield background, centered card with contact form,
   scroll-to-top button, and minimal footer.
   ============================================================ */
import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaLinkedinIn, FaGithub, FaInstagram, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { SiCodechef } from 'react-icons/si'
import emailjs from 'emailjs-com'

gsap.registerPlugin(ScrollTrigger)

/* ---------- Starfield / Particle Background ---------- */
function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let stars = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.2,
        o: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.3 + 0.05,
        dir: Math.random() > 0.5 ? 1 : -1,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      stars.forEach((s) => {
        s.o += s.speed * 0.01 * s.dir
        if (s.o > 0.65 || s.o < 0.05) s.dir *= -1
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.o})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
      }}
    />
  )
}

/* ---------- Scroll To Top Button ---------- */
function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        .fab-btn {
          position: fixed;
          bottom: 32px;
          right: 32px;
          z-index: 100;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #6d28d9);
          border: none;
          cursor: none;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 24px rgba(139,92,246,0.4);
        }
        @media (max-width: 768px) {
          .fab-btn {
            bottom: 20px;
            right: 20px;
            width: 38px;
            height: 38px;
          }
        }
      `}</style>
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fab-btn"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.25 }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </motion.button>
    </>
  )
}

/* ---------- Contact Section ---------- */
export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-card',
        { y: 50, opacity: 0 },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)

    try {
      await emailjs.send(
        "service_02w60kp",
        "template_y0cm1wi",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "u3eYH4T-nN4UBde38"
      )
      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    } catch (error) {
      console.error(error)
      alert("Failed to send message. Please try again later.")
    } finally {
      setSending(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '13.5px',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '6px',
    fontWeight: 500,
  }

  return (
    <>
      <ScrollToTop />

      <section
        id="contact"
        ref={sectionRef}
        style={{
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '80px',
          paddingBottom: '0',
          background: '#0a0a12',
        }}
      >
        {/* Starfield background */}
        <StarField />

        {/* Subtle radial glow behind the card */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(139,92,246,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px 60px' }}>

          {/* ===== Card ===== */}
          <motion.div
            className="contact-card"
            style={{
              width: '100%',
              maxWidth: '480px',
              background: 'rgba(18,15,28,0.85)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '40px 36px',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Heading */}
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '28px', fontWeight: 700, color: '#fff',
              marginBottom: '8px',
            }}>
              Let's Talk
            </h2>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '28px', lineHeight: 1.6 }}>
              For collaborations, freelance work, or just sharing ideas.
            </p>

            {/* Form */}
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  textAlign: 'center', padding: '32px 0',
                  color: 'rgba(255,255,255,0.75)', fontSize: '15px',
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '12px' }}>✅</div>
                Message sent! I'll get back to you soon.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Full Name */}
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.6)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.6)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Say hello..."
                    required
                    rows={4}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.6)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ opacity: 0.9 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: '100%',
                    padding: '13px',
                    borderRadius: '8px',
                    background: sending
                      ? 'rgba(139,92,246,0.5)'
                      : 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    border: 'none',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: sending ? 'not-allowed' : 'none',
                    letterSpacing: '0.02em',
                    transition: 'opacity 0.2s',
                    fontFamily: 'inherit',
                  }}
                >
                  {sending ? 'Sending…' : 'Send message'}
                </motion.button>
              </form>
            )}
          </motion.div>

        </div>

        {/* ===== Footer ===== */}
        <div style={{
          position: 'relative', zIndex: 2,
          borderTop: '1px solid rgba(255,255,255,0.07)',
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          background: 'rgba(8,7,16,0.6)',
          backdropFilter: 'blur(8px)',
        }}>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', margin: 0 }}>
            © {new Date().getFullYear()} Mohammed Sohail Shirazi. All rights reserved.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {[
              { href: 'https://www.linkedin.com/in/sohail-shirazi-180mss7/', Icon: FaLinkedinIn },
              { href: 'https://www.instagram.com/imsohail.s/', Icon: FaInstagram },
              { href: 'https://x.com/imshirazi7', Icon: FaXTwitter },
              { href: 'mailto:shirazisohail.md@gmail.com', Icon: FaEnvelope },
              { href: 'https://github.com/imsohail07', Icon: FaGithub },
              { href: 'https://www.codechef.com/users/imsohail07', Icon: SiCodechef },
            ].map(({ href, Icon }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, color: '#fff' }}
                style={{ color: 'rgba(255,255,255,0.35)', cursor: 'none', transition: 'color 0.2s' }}
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>

          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', margin: 0 }}>
            Built with React &amp; Three.js
          </p>
        </div>
      </section>
    </>
  )
}
