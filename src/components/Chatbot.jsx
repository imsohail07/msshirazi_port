/* ============================================================
   Chatbot.jsx – Premium floating AI chatbot for portfolio
   Answers questions about Sohail using an embedded knowledge base.
   ============================================================ */
import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─── Knowledge Base ─── */
const KNOWLEDGE = {
  name: 'Mohammed Sohail Shirazi',
  nickname: 'Sohail',
  location: 'Hyderabad, India',
  timezone: 'UTC+5:30',
  availability: '9am – 6pm IST',
  email: 'shirazisohail.md@gmail.com',
  github: 'https://github.com/imsohail07',
  linkedin: 'https://www.linkedin.com/in/sohail-shirazi-180mss7/',
  instagram: 'https://www.instagram.com/imsohail.s/',
  twitter: 'https://x.com/imshirazi7',
  codechef: 'https://www.codechef.com/users/imsohail07',
  title: 'AI & Data Engineering Enthusiast',
  bio: "I love turning ideas into real, usable products that make people's lives easier. Beyond coding, I enjoy exploring new tools, sharing tech insights with my community, and working on research papers whenever I travel through new problems.",
  whatIDo: 'Open-source projects, experiments, and side products focused on clean UX and long-term maintainability.',
  skills: {
    languages: ['Python', 'Java', 'C/C++'],
    frontend: ['React'],
    backend: ['Spring Boot'],
    ml: ['TensorFlow', 'Scikit-Learn', 'Deep Learning', 'Machine Learning'],
    data: ['SQL', 'MongoDB', 'Apache Spark', 'Power BI', 'Data Engineering', 'Data Visualization'],
    tools: ['Git'],
  },
  projects: [
    {
      title: 'AI-Based Crop Yield Prediction',
      tag: 'Machine Learning',
      tech: ['LSTM', 'ANN', 'CNN', 'Python', 'TensorFlow'],
      description: 'Hybrid deep learning model (CNN-LSTM-Attention) predicting crop yield under climate change using historical agricultural data. Published research paper.',
      year: '2024',
    },
    {
      title: 'CrisisGuard',
      tag: 'Full-Stack',
      tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
      description: 'Full-stack disaster management system with real-time alerts, resource tracking, volunteer coordination, and admin dashboard.',
      year: '2024',
    },
    {
      title: 'Space Debris Dashboard',
      tag: 'Data Visualization',
      tech: ['React', 'D3.js', 'Three.js', 'NASA API'],
      description: 'Interactive dashboard visualizing orbital debris with filterable charts, 3D orbit trajectories, and real-time tracking data.',
      year: '2023',
    },
    {
      title: 'AI-Powered Sales Intelligence',
      tag: 'Analytics',
      tech: ['Power BI', 'Python', 'AI Analytics', 'ML'],
      description: 'Retail analytics platform with predictive sales insights, trend forecasting, inventory optimization, and executive dashboards.',
      year: '2023',
    },
  ],
  achievements: {
    researchPapers: '2+ published in deep learning & agriculture',
    certifications: '10+ from AWS, Google, Coursera & more',
    projectsBuilt: '12+ full-stack, ML & data projects',
    technologies: '20+ languages, frameworks & tools',
  },
  builtWith: 'React & Three.js',
}

/* ─── Intent Matching ─── */
function getResponse(input) {
  const q = input.toLowerCase().trim()
  const K = KNOWLEDGE

  // Greetings
  if (/^(hi|hello|hey|howdy|sup|yo|greetings|hola)/i.test(q)) {
    return `Hey there! 👋 I'm Sohail's portfolio assistant. Ask me anything about his skills, projects, experience, or how to get in touch!`
  }

  // Name
  if (/your name|who (are you|is (sohail|he))|tell me about (yourself|sohail|him)/i.test(q)) {
    return `I'm the AI assistant for **${K.name}**! ${K.bio}`
  }

  // Contact / Email
  if (/email|contact|reach|hire|connect|get in touch|talk/i.test(q)) {
    return `📧 You can reach Sohail at **${K.email}**\n\n🔗 **LinkedIn:** ${K.linkedin}\n🐙 **GitHub:** ${K.github}\n🐦 **Twitter:** ${K.twitter}\n\nHe's available ${K.availability} (${K.timezone}).`
  }

  // Location
  if (/where|location|based|live|city|country|from/i.test(q)) {
    return `📍 Sohail is based in **${K.location}** (${K.timezone}). He's available ${K.availability}.`
  }

  // Skills
  if (/skill|tech|stack|language|framework|tool|what (does he|do you) (know|use)|proficient/i.test(q)) {
    const s = K.skills
    return `🛠️ **Sohail's Tech Stack:**\n\n**Languages:** ${s.languages.join(', ')}\n**Frontend:** ${s.frontend.join(', ')}\n**Backend:** ${s.backend.join(', ')}\n**ML/AI:** ${s.ml.join(', ')}\n**Data:** ${s.data.join(', ')}\n**Tools:** ${s.tools.join(', ')}`
  }

  // Specific project queries
  if (/crop|yield|agriculture|farm/i.test(q)) {
    const p = K.projects[0]
    return `🌾 **${p.title}** (${p.year})\n\n${p.description}\n\n**Tech:** ${p.tech.join(', ')}`
  }
  if (/crisis|disaster|volunteer/i.test(q)) {
    const p = K.projects[1]
    return `🚨 **${p.title}** (${p.year})\n\n${p.description}\n\n**Tech:** ${p.tech.join(', ')}`
  }
  if (/space|debris|orbit|nasa/i.test(q)) {
    const p = K.projects[2]
    return `🛰️ **${p.title}** (${p.year})\n\n${p.description}\n\n**Tech:** ${p.tech.join(', ')}`
  }
  if (/sales|retail|intelligence|power bi/i.test(q)) {
    const p = K.projects[3]
    return `📊 **${p.title}** (${p.year})\n\n${p.description}\n\n**Tech:** ${p.tech.join(', ')}`
  }

  // Projects (general)
  if (/project|work|portfolio|built|build|made|create/i.test(q)) {
    let resp = `🚀 **Sohail's Projects:**\n\n`
    K.projects.forEach((p) => {
      resp += `• **${p.title}** (${p.year}) — ${p.tag}\n  ${p.description.slice(0, 80)}…\n\n`
    })
    return resp + `Ask about any specific project for more details!`
  }

  // Achievements
  if (/achieve|accomplish|cert|paper|research|award|number|stat/i.test(q)) {
    const a = K.achievements
    return `🏆 **Achievements:**\n\n📄 **Research Papers:** ${a.researchPapers}\n🎓 **Certifications:** ${a.certifications}\n💻 **Projects Built:** ${a.projectsBuilt}\n⚡ **Technologies:** ${a.technologies}`
  }

  // GitHub
  if (/github|repo|code|open.?source/i.test(q)) {
    return `🐙 Check out Sohail's GitHub: **${K.github}**\n\nHe focuses on ${K.whatIDo.toLowerCase()}`
  }

  // Social media
  if (/social|linkedin|twitter|instagram|codechef/i.test(q)) {
    return `🔗 **Sohail's Socials:**\n\n• LinkedIn: ${K.linkedin}\n• GitHub: ${K.github}\n• Twitter: ${K.twitter}\n• Instagram: ${K.instagram}\n• CodeChef: ${K.codechef}`
  }

  // Experience / What does he do
  if (/experience|do|work on|speciali|focus|interest|passion/i.test(q)) {
    return `💡 Sohail is an **${K.title}**. ${K.bio}\n\nHe specializes in: ${K.whatIDo}`
  }

  // Python / ML specific
  if (/python|machine learning|deep learning|ai|artificial|tensorflow|neural/i.test(q)) {
    return `🤖 Sohail is deeply experienced in **AI & ML**, working with TensorFlow, Scikit-Learn, and deep learning architectures like CNN, LSTM, and Attention models. He's published ${K.achievements.researchPapers} and built ${K.achievements.projectsBuilt}.`
  }

  // Java / Spring Boot
  if (/java|spring/i.test(q)) {
    return `☕ Sohail works with **Java & Spring Boot** for backend development. His CrisisGuard project is a full-stack app built with React + Spring Boot + MySQL.`
  }

  // Resume / CV
  if (/resume|cv|download|pdf/i.test(q)) {
    return `📋 For Sohail's resume, you can reach out directly via email: **${K.email}** — he'll be happy to share it!`
  }

  // Thanks
  if (/thank|thanks|thx|cheers/i.test(q)) {
    return `You're welcome! 😊 Feel free to ask anything else about Sohail's work.`
  }

  // Bye
  if (/bye|goodbye|see you|later|cya/i.test(q)) {
    return `Goodbye! 👋 Feel free to come back anytime. Don't forget to check out the Contact section if you'd like to reach Sohail!`
  }

  // How was this built
  if (/how.*(built|made|site|website|portfolio)|what.*built with/i.test(q)) {
    return `🛠️ This portfolio is built with **${K.builtWith}**, featuring Framer Motion animations, GSAP scroll effects, and a stunning DNA helix 3D scene.`
  }

  // Fallback
  return `I can answer questions about Sohail's **skills**, **projects**, **achievements**, **contact info**, **location**, and more! Try asking:\n\n• "What are his skills?"\n• "Tell me about his projects"\n• "How can I contact him?"\n• "What has he achieved?"`
}

/* ─── Simple Markdown-like renderer ─── */
function renderText(text) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g)
    const rendered = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j} style={{ color: '#fff', fontWeight: 600 }}>{part.slice(2, -2)}</strong>
      }
      return part
    })
    return (
      <span key={i}>
        {rendered}
        {i < lines.length - 1 && <br />}
      </span>
    )
  })
}

/* ─── Suggested Questions ─── */
const SUGGESTIONS = [
  'What are his skills?',
  'Tell me about his projects',
  'How can I contact him?',
  'What has he achieved?',
]

/* ─── Chat Component ─── */
export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hey! 👋 I'm Sohail's AI assistant. Ask me anything about his skills, projects, or how to reach him!" },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const handleSend = useCallback((text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')

    setMessages((prev) => [...prev, { role: 'user', text: msg }])
    setIsTyping(true)

    setTimeout(() => {
      const response = getResponse(msg)
      setMessages((prev) => [...prev, { role: 'bot', text: response }])
      setIsTyping(false)
    }, 600 + Math.random() * 600)
  }, [input])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <style>{`
        .chatbot-fab {
          position: fixed;
          bottom: 90px;
          right: 32px;
          z-index: 99;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00d4ff, #8b5cf6);
          border: none;
          cursor: none;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 24px rgba(0, 212, 255, 0.35), 0 0 60px rgba(139, 92, 246, 0.15);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .chatbot-fab:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 32px rgba(0, 212, 255, 0.5), 0 0 80px rgba(139, 92, 246, 0.25);
        }
        .chatbot-panel {
          position: fixed;
          bottom: 90px;
          right: 32px;
          z-index: 100;
          width: 380px;
          max-height: 520px;
          display: flex;
          flex-direction: column;
          background: rgba(14, 12, 22, 0.95);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 8px 64px rgba(0, 0, 0, 0.6), 0 0 40px rgba(139, 92, 246, 0.08);
        }
        .chatbot-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.08) transparent;
        }
        .chatbot-messages::-webkit-scrollbar { width: 4px; }
        .chatbot-messages::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
        }
        .chatbot-input-area {
          display: flex;
          gap: 8px;
          padding: 12px 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(10, 8, 18, 0.6);
        }
        .chatbot-input-area input {
          flex: 1;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 10px 14px;
          color: #fff;
          font-size: 13px;
          outline: none;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .chatbot-input-area input:focus {
          border-color: rgba(139, 92, 246, 0.5);
        }
        .chatbot-input-area input::placeholder {
          color: rgba(255, 255, 255, 0.25);
        }
        .chatbot-send-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, #00d4ff, #8b5cf6);
          border: none;
          cursor: none;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: opacity 0.2s;
        }
        .chatbot-send-btn:hover { opacity: 0.85; }
        @media (max-width: 480px) {
          .chatbot-panel {
            right: 8px;
            left: 8px;
            bottom: 80px;
            width: auto;
            max-height: 70vh;
          }
          .chatbot-fab {
            bottom: 76px;
            right: 20px;
            width: 46px;
            height: 46px;
          }
        }
      `}</style>

      {/* FAB Toggle */}
      <AnimatePresence>
        {!open && (
          <motion.button
            className="chatbot-fab"
            onClick={() => setOpen(true)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            aria-label="Open chat"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(10,8,18,0.5)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #00d4ff, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px',
                }}>
                  🤖
                </div>
                <div>
                  <p style={{
                    fontSize: '13px', fontWeight: 600, color: '#fff',
                    fontFamily: "'Space Grotesk', sans-serif", margin: 0,
                  }}>
                    Sohail's Assistant
                  </p>
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                    Ask me anything
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: 'none', border: 'none',
                  color: 'rgba(255,255,255,0.3)', cursor: 'none',
                  padding: '4px', transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                aria-label="Close chat"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                  }}
                >
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: msg.role === 'user'
                      ? '14px 14px 4px 14px'
                      : '14px 14px 14px 4px',
                    background: msg.role === 'user'
                      ? 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))'
                      : 'rgba(255,255,255,0.05)',
                    border: msg.role === 'user'
                      ? '1px solid rgba(0,212,255,0.2)'
                      : '1px solid rgba(255,255,255,0.06)',
                    fontSize: '13px',
                    lineHeight: 1.65,
                    color: msg.role === 'user'
                      ? 'rgba(255,255,255,0.9)'
                      : 'rgba(255,255,255,0.7)',
                  }}>
                    {renderText(msg.text)}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ alignSelf: 'flex-start' }}
                >
                  <div style={{
                    padding: '10px 18px',
                    borderRadius: '14px 14px 14px 4px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex', gap: '4px', alignItems: 'center',
                  }}>
                    {[0, 1, 2].map(j => (
                      <motion.span
                        key={j}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: j * 0.2 }}
                        style={{
                          width: '6px', height: '6px', borderRadius: '50%',
                          background: 'rgba(255,255,255,0.4)', display: 'block',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Suggestions (only after first bot message) */}
              {messages.length === 1 && !isTyping && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSend(s)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.55)',
                        fontSize: '11px',
                        cursor: 'none',
                        fontFamily: 'inherit',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'
                        e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                        e.currentTarget.style.color = 'rgba(255,255,255,0.55)'
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="chatbot-input-area">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Sohail..."
                disabled={isTyping}
              />
              <button
                className="chatbot-send-btn"
                onClick={() => handleSend()}
                disabled={isTyping || !input.trim()}
                style={{ opacity: input.trim() ? 1 : 0.4 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
