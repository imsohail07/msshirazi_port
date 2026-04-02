/* ============================================================
   Projects.jsx – Premium bento-style project cards
   Each card has: colored accent bar, tech tags, description,
   and hover lift/glow effect. Modal on click for details.
   ============================================================ */
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'AI-Based Crop Yield Prediction',
    tag: 'Machine Learning',
    tech: ['LSTM', 'ANN', 'CNN', 'Python', 'TensorFlow'],
    description:
      'Hybrid deep learning model (CNN-LSTM-Attention) predicting crop yield under climate change using historical agricultural data. Published research paper.',
    github: '#',
    demo: '#',
    accent: '#00d4ff',
    year: '2024',
  },
  {
    title: 'CrisisGuard',
    tag: 'Full-Stack',
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
    description:
      'Full-stack disaster management system with real-time alerts, resource tracking, volunteer coordination, and admin dashboard.',
    github: '#',
    demo: '#',
    accent: '#8b5cf6',
    year: '2024',
  },
  {
    title: 'Space Debris Dashboard',
    tag: 'Data Visualization',
    tech: ['React', 'D3.js', 'Three.js', 'NASA API'],
    description:
      'Interactive dashboard visualizing orbital debris with filterable charts, 3D orbit trajectories, and real-time tracking data.',
    github: '#',
    demo: '#',
    accent: '#00d4ff',
    year: '2023',
  },
  {
    title: 'AI-Powered Sales Intelligence',
    tag: 'Analytics',
    tech: ['Power BI', 'Python', 'AI Analytics', 'ML'],
    description:
      'Retail analytics platform with predictive sales insights, trend forecasting, inventory optimization, and executive dashboards.',
    github: '#',
    demo: '#',
    accent: '#8b5cf6',
    year: '2023',
  },
]

/* ---------- Project Modal ---------- */
function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)',
        padding: '20px',
      }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '520px', width: '100%',
          background: '#13111e',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px', padding: '36px',
          position: 'relative',
        }}
      >
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: '18px', right: '18px',
          background: 'none', border: 'none',
          color: 'rgba(255,255,255,0.3)', cursor: 'none',
          transition: 'color 0.2s',
        }}
          onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
          onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Accent bar + tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ width: '28px', height: '3px', borderRadius: '2px', background: project.accent }} />
          <span style={{
            fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
            color: project.accent, fontWeight: 600,
          }}>
            {project.tag}
          </span>
          <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
            {project.year}
          </span>
        </div>

        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '22px', fontWeight: 700, color: '#fff',
          marginBottom: '12px', lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13.5px', lineHeight: 1.8, marginBottom: '20px' }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '4px 12px', borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.4)',
            }}>
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{
              padding: '10px 22px', borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.55)', fontSize: '13px',
              fontWeight: 500, cursor: 'none', textDecoration: 'none',
              transition: 'all 0.2s',
            }}>
            GitHub
          </a>
          <a href={project.demo} target="_blank" rel="noopener noreferrer"
            style={{
              padding: '10px 22px', borderRadius: '10px',
              background: `linear-gradient(135deg, #00d4ff, #8b5cf6)`,
              color: '#fff', fontSize: '13px', fontWeight: 600,
              cursor: 'none', textDecoration: 'none',
            }}>
            Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------- Projects Section ---------- */
export default function Projects() {
  const [selected, setSelected] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card',
        { y: 40, opacity: 0 },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} style={{ padding: '100px 0' }}>
      <div className="section-wrapper">
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{
            fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)', marginBottom: '12px', fontWeight: 500,
          }}>
            03 / Work
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, color: '#fff',
          }}>
            Selected{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Projects
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '16px',
        }}>
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className="project-card"
              onClick={() => setSelected(project)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '28px',
                cursor: 'none',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${project.accent}33`
                e.currentTarget.style.boxShadow = `0 0 40px ${project.accent}18`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: '2px',
                background: `linear-gradient(90deg, ${project.accent}00, ${project.accent}bb, ${project.accent}00)`,
              }} />

              {/* Tag + year */}
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: '16px',
              }}>
                <span style={{
                  fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: project.accent, fontWeight: 600,
                  padding: '3px 10px', borderRadius: '20px',
                  background: `${project.accent}15`,
                  border: `1px solid ${project.accent}30`,
                }}>
                  {project.tag}
                </span>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                  {project.year}
                </span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '17px', fontWeight: 700, color: '#fff',
                marginBottom: '10px', lineHeight: 1.35,
              }}>
                {project.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: '13px', color: 'rgba(255,255,255,0.42)',
                lineHeight: 1.75, marginBottom: '20px',
              }}>
                {project.description.slice(0, 100)}…
              </p>

              {/* Tech pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {project.tech.slice(0, 3).map(t => (
                  <span key={t} style={{
                    fontSize: '10px', padding: '3px 10px', borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.38)',
                    letterSpacing: '0.06em',
                  }}>
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span style={{
                    fontSize: '10px', padding: '3px 10px', borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.22)',
                  }}>
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>

              {/* Footer arrow */}
              <div style={{
                display: 'flex', justifyContent: 'flex-end',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke={project.accent} strokeWidth="1.5" opacity="0.7">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
