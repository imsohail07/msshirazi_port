/* ============================================================
   Skills.jsx – Two animated marquee rows with tech icons
   ============================================================ */
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaPython, FaJava, FaReact, FaGitAlt, FaDatabase, FaChartBar } from 'react-icons/fa'
import {
  SiTensorflow,
  SiMongodb,
  SiSpringboot,
  SiCplusplus,
  SiMysql,
  SiScikitlearn,
  SiApachespark,
} from 'react-icons/si'

gsap.registerPlugin(ScrollTrigger)

const row1 = [
  { label: 'Python',       Icon: FaPython,          color: '#3776AB' },
  { label: 'Java',         Icon: FaJava,            color: '#ED8B00' },
  { label: 'C / C++',     Icon: SiCplusplus,       color: '#00599C' },
  { label: 'React',        Icon: FaReact,           color: '#61DAFB' },
  { label: 'Spring Boot',  Icon: SiSpringboot,      color: '#6DB33F' },
  { label: 'TensorFlow',   Icon: SiTensorflow,      color: '#FF6F00' },
  { label: 'Scikit-Learn', Icon: SiScikitlearn,     color: '#F7931E' },
  { label: 'Git',          Icon: FaGitAlt,          color: '#F05032' },
]

const row2 = [
  { label: 'SQL',               Icon: SiMysql,       color: '#4479A1' },
  { label: 'MongoDB',           Icon: SiMongodb,     color: '#47A248' },
  { label: 'Power BI',          Icon: FaChartBar,    color: '#F2C811' },
  { label: 'Apache Spark',      Icon: SiApachespark, color: '#E25A1C' },
  { label: 'Data Engineering',  Icon: FaDatabase,    color: '#00d4ff' },
  { label: 'Machine Learning',  Icon: SiTensorflow,  color: '#FF6F00' },
  { label: 'Deep Learning',     Icon: SiScikitlearn, color: '#F7931E' },
  { label: 'Data Viz',          Icon: FaChartBar,    color: '#F2C811' },
]

function SkillBadge({ label, Icon, color }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 20px',
        borderRadius: '12px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        marginRight: '12px',
      }}
    >
      <Icon size={16} style={{ color, flexShrink: 0 }} />
      <span style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.78)' }}>
        {label}
      </span>
    </div>
  )
}

function MarqueeRow({ items, reverse }) {
  const doubled = [...items, ...items, ...items]
  return (
    <div style={{ overflow: 'hidden', position: 'relative', padding: '6px 0' }}>
      {/* Left fade */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '140px', zIndex: 2,
        background: 'linear-gradient(to right, #0a0a0a 40%, transparent)',
        pointerEvents: 'none',
      }} />
      {/* Right fade */}
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '140px', zIndex: 2,
        background: 'linear-gradient(to left, #0a0a0a 40%, transparent)',
        pointerEvents: 'none',
      }} />

      <div style={{
        display: 'flex',
        width: 'max-content',
        animation: `${reverse ? 'marqueeReverse' : 'marqueeForward'} 35s linear infinite`,
      }}>
        {doubled.map(({ label, Icon, color }, i) => (
          <SkillBadge key={`${label}-${i}`} label={label} Icon={Icon} color={color} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skills-heading',
        { y: 40, opacity: 0 },
        {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} style={{ padding: '100px 0', overflow: 'hidden' }}>

      {/* Keyframes injected via style tag at the section level */}
      <style>{`
        @keyframes marqueeForward {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      {/* Heading */}
      <div className="section-wrapper">
        <div className="skills-heading" style={{ textAlign: 'center', marginBottom: '52px' }}>
          <p style={{
            fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)', marginBottom: '12px', fontWeight: 500,
          }}>
            02 / Skills
          </p>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(26px, 4vw, 40px)',
            fontWeight: 700,
            color: '#fff',
          }}>
            Technologies I{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Work With
            </span>
          </h2>
        </div>
      </div>

      {/* Two scrolling rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <MarqueeRow items={row1} reverse={false} />
        <MarqueeRow items={row2} reverse={true} />
      </div>
    </section>
  )
}
