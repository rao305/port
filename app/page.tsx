'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ChevronDown, Menu, X, Mail, ExternalLink } from 'lucide-react'

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = ['Timeline', 'Projects', 'Resume', 'Contact']

  const techStack = [
    'LLM Orchestration',
    'Contextual Memory & SOC',
    'RAG Systems',
    'Multi-LLM Routing',
    'Computer Vision',
    'End-to-End AI Scaling',
    'System Design & Architecture',
    'PyTorch & CNNs',
    'Claude & Vibe-Coding Workflows',
    'Hardware-Aware AI'
  ]

  const timelineEntries = [
    {
      year: '2025',
      period: 'Oct – Present',
      title: 'Full-Stack & AI Engineer',
      organization: 'Purdue Data Mine – Indiana Soybean Association',
      description: 'Built a geospatial ETL pipeline using GeoPandas and Shapely to process Indiana county-level farm field boundaries at ~25 fields/sec. Developed backend metadata services and React-Leaflet mapping interfaces to turn shapefiles into parcel-level intelligence dashboards. Implemented AI-driven eligibility matching across agricultural incentive programs.',
      tech: ['GeoPandas', 'Shapely', 'React-Leaflet', 'ETL', 'Geospatial AI']
    },
    {
      year: '2026',
      period: 'March',
      title: 'IndyVerse Response',
      organization: 'Hackathon Project',
      description: 'Trained a CNN-based fall detection model using temporal video frame features for real-time collapse, motionless, and distress detection. Built an AI emergency detection pipeline streaming iPhone video/audio into computer vision inference. Engineered a live React + Socket.IO + MongoDB Atlas + Redis dashboard for real-time monitoring aligned with IMPD, Fire Dept., and IU Health.',
      link: 'https://github.com/rao305/indyverse',
      demoLink: 'https://www.youtube.com/watch?v=dyopDhCjs0w&t=32s',
      tech: ['CNN', 'PyTorch', 'Computer Vision', 'Socket.IO', 'React', 'MongoDB', 'Redis']
    },
    {
      year: '2025',
      period: 'Present',
      title: 'Syntra.ai',
      organization: 'Personal Project',
      description: 'Unified memory architecture enabling seamless context continuity across multiple LLM providers (OpenAI, Anthropic, Gemini, Perplexity, Kimi). Intelligent routing system dynamically selects the optimal model for each task based on capability profiles, cost, and latency constraints. Implemented persistent contextual memory using Qdrant vector embeddings for state-of-context (SOC) preservation across model switches, with cross-provider session management and sub-200ms p95 time-to-first-token.',
      link: 'https://github.com/rao305/Syntra.ai',
      tech: ['LLM Orchestration', 'Qdrant Vector DB', 'Multi-Model Routing', 'Contextual Memory', 'RAG', 'Real-Time Observability']
    },
    {
      year: '2025',
      period: 'Aug – Nov',
      title: 'Boiler AI',
      organization: 'Purdue University – Software Engineering Intern',
      description: 'Built Boiler AI, an AI-powered end-to-end degree planning assistant. Architected a graph-aware RAG backend (FastAPI + PostgreSQL/pgvector + Neo4j) that parses transcripts and validates prerequisites, reducing advising workload by ~30%. Integrated LMS and audit systems via REST/gRPC with OAuth2 + RBAC (99.9% sync accuracy).',
      link: 'https://github.com/rao305/boilerai',
      demoLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7382491850273820672/?originTrackingId=f0x6bBd8cHjg6Tq%2BUA4wfw%3D%3D',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Neo4j', 'RAG', 'OAuth2', 'gRPC']
    }
  ]

  const projects = [
    {
      year: '2025',
      title: 'Syntra.ai – Enterprise LLM Orchestration Platform',
      description: 'Unified memory architecture enabling seamless context continuity across multiple LLM providers with intelligent routing that dynamically selects the optimal model for each task.',
      tech: ['LLM Orchestration', 'Qdrant Vector DB', 'Multi-Model Routing', 'Contextual Memory', 'RAG'],
      link: 'https://github.com/rao305/Syntra.ai'
    },
    {
      year: '2025',
      title: 'Boiler AI – AI Degree Planner for Purdue',
      description: 'AI-powered transcript parsing + graph-aware RAG for instant degree planning and prerequisite validation.',
      tech: ['FastAPI', 'Neo4j', 'pgvector', 'RAG', 'OAuth2'],
      link: 'https://github.com/rao305/boilerai',
      demoLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7382491850273820672/?originTrackingId=f0x6bBd8cHjg6Tq%2BUA4wfw%3D%3D'
    },
    {
      year: '2026',
      title: 'IndyVerse Response – Real-Time Fall Detection & Emergency Dashboard',
      description: 'CNN-based computer vision pipeline for emergency detection with live responder dashboard.',
      tech: ['CNN', 'PyTorch', 'Computer Vision', 'Real-Time Streaming'],
      link: 'https://github.com/rao305/indyverse',
      demoLink: 'https://www.youtube.com/watch?v=dyopDhCjs0w&t=32s'
    }
  ]

  const skills = [
    'Languages: Python, TypeScript, JavaScript, Java, C, C++, SQL',
    'Backend: FastAPI, Node.js, Express, PostgreSQL, MongoDB, Redis, Qdrant',
    'Data/AI: PyTorch, TensorFlow, OpenCV, LIDAR, Deep Learning, Computer Vision, Neural Network Modeling, LangChain, RAG, Vector DBs, Neo4j, Weights & Biases',
    'Frontend: React, Next.js, Tailwind CSS, Leaflet, Socket.IO',
    'DevOps/Tools: Docker, Git, GCP, Linux'
  ]

  const coursework = [
    'Data Structures and Algorithms',
    'Computer Architecture',
    'Data Mining and Machine Learning',
    'Probability'
  ]

  return (
    <div className="min-h-screen text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">Rohit Rao</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-gray-300 hover:text-[#14b8a6] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/resume.pdf"
              download="RohitRao_Resume26.pdf"
              className="hidden md:flex items-center gap-2 px-4 py-2 glass glass-hover rounded-full text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 glass rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-[#14b8a6] transition-colors"
                >
                  {link}
                </a>
              ))}
              <a
                href="/resume.pdf"
                download="RohitRao_Resume26.pdf"
                className="flex items-center gap-2 px-4 py-2 glass glass-hover rounded-lg text-sm font-medium justify-center"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl"
        >
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-r from-white via-white to-[#14b8a6] bg-clip-text text-transparent">
            Rohit Rao
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-4 leading-relaxed">
            AI/ML Systems Architect • Agentic Systems & Decision Intelligence • Contextual Reasoning Engine Builder
          </p>
          <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
            Building production-grade agentic AI systems with contextual reasoning, decision intelligence, multi-LLM orchestration, and thought engine architectures.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-6 h-6 text-[#14b8a6] animate-bounce" />
        </motion.div>
      </section>

      {/* Currently Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-[#14b8a6] mb-6 font-semibold">
              CURRENTLY
            </h2>
            <p className="text-2xl md:text-3xl text-gray-300 font-light leading-relaxed">
              Full-Stack & AI Engineer @{' '}
              <span className="text-[#14b8a6] font-medium">Purdue Data Mine – Indiana Soybean Association</span>
              <span className="text-gray-500 block mt-2 text-xl">Oct 2025 – Present</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Focus Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-[#14b8a6] mb-8 font-semibold">
              FOCUS
            </h2>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-2 glass glass-hover rounded-full text-sm font-medium cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#14b8a6] mb-20 font-semibold text-center"
          >
            TIMELINE
          </motion.h2>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#14b8a6] via-[#14b8a6]/50 to-transparent" />

            <div className="space-y-16">
              {timelineEntries.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-[-6px] top-6 w-3 h-3 rounded-full bg-[#14b8a6] shadow-[0_0_10px_#14b8a6]" />

                  <div className="flex flex-col md:flex-row md:items-start gap-6 mb-4">
                    <div className="md:min-w-[120px]">
                      <div className="text-4xl font-bold">{entry.year}</div>
                      <div className="text-sm text-gray-500">{entry.period}</div>
                    </div>

                    <div className="flex-1 glass glass-hover rounded-2xl p-8">
                      <h3 className="text-2xl font-bold mb-2">{entry.title}</h3>
                      <p className="text-[#14b8a6] mb-4 font-medium">{entry.organization}</p>
                      <p className="text-gray-400 leading-relaxed mb-6">{entry.description}</p>

                      <div className="flex gap-3 mb-6">
                        {entry.demoLink && (
                          <a
                            href={entry.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:border-[#14b8a6] hover:text-[#14b8a6] transition-all"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Product Demo
                          </a>
                        )}
                        {entry.link && (
                          <a
                            href={entry.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#14b8a6] hover:underline text-sm font-medium inline-flex items-center gap-1"
                          >
                            GitHub →
                          </a>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {entry.tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#14b8a6] mb-12 font-semibold text-center"
          >
            PROJECTS & RECOGNITION
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass glass-hover rounded-2xl p-6 relative"
              >
                <div className="text-xs text-[#14b8a6] font-semibold mb-3">{project.year}</div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 hover:border-[#14b8a6] hover:text-[#14b8a6] transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Product Demo
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#14b8a6] text-sm font-medium hover:underline inline-block"
                  >
                    GitHub →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#14b8a6] mb-12 font-semibold text-center"
          >
            RESUME
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-6">Education</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                <span className="text-white font-semibold">Purdue University</span>
                <br />
                B.S. Computer Science
                <br />
                <span className="text-[#14b8a6]">Machine Intelligence and Computer Vision</span>
                <br />
                GPA 3.50/4.00
                <br />
                <span className="text-gray-500">Aug 2024 – Dec 2027</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass glass-hover rounded-2xl p-8 flex flex-col items-center justify-center text-center"
            >
              <h3 className="text-2xl font-bold mb-4">Get the Full Picture</h3>
              <p className="text-gray-400 mb-8">
                Download my complete resume for a detailed look at my experience, education, and skills.
              </p>
              <a
                href="/resume.pdf"
                download="RohitRao_Resume26.pdf"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#14b8a6] hover:bg-[#0d9488] text-black font-semibold rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
              >
                <Download className="w-5 h-5" />
                Download Full Resume
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Technical Skills</h3>
            <ul className="space-y-4">
              {skills.map((skill, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#14b8a6]/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#14b8a6]" />
                  </div>
                  <span className="text-gray-300">{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mt-6"
          >
            <h3 className="text-2xl font-bold mb-6">Relevant Coursework</h3>
            <div className="flex flex-wrap gap-3">
              {coursework.map((course, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm uppercase tracking-widest text-[#14b8a6] mb-12 font-semibold text-center">
              LET'S CONNECT
            </h2>

            <p className="text-center text-gray-400 mb-12 text-lg">
              Interested in AI systems, contextual memory architectures, computer vision, or just talking about scaling LLMs end-to-end?
              <br />
              Reach out.
            </p>

            <div className="glass glass-hover rounded-2xl p-8 max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                  href="https://linkedin.com/in/rohit-r-b56b3828a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 glass glass-hover rounded-lg w-full sm:w-auto justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span className="font-medium">LinkedIn</span>
                </a>
                <a
                  href="mailto:rao305@purdue.edu"
                  className="flex items-center gap-3 px-6 py-3 glass glass-hover rounded-lg w-full sm:w-auto justify-center"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-medium">Message</span>
                </a>
                <a
                  href="https://github.com/rao305"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 glass glass-hover rounded-lg w-full sm:w-auto justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  <span className="font-medium">GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Rohit Rao • Built with Tailwind + v0
          </p>
          <a
            href="#home"
            className="inline-block mt-4 text-[#14b8a6] text-sm hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
