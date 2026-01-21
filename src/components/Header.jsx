import React, { useState, useEffect } from 'react'
import { useParallax } from '../hooks/useScrollAnimation'

const Header = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const scrollY = useParallax()

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <header 
      className="min-h-screen flex flex-col justify-center items-center px-12 md:px-24 lg:px-36 pt-32 pb-12 text-center relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://d2ghx8biuioax8.cloudfront.net/main-website-images/Aiast-header2.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transform: `translateY(${scrollY * 0.3}px)`,
      }}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-blue/80 via-dark-blue/60 to-dark-blue/80"></div>
      
      {/* Interactive Mouse Follow Effect */}
      <div 
        className="absolute w-[600px] h-[600px] bg-blue/10 rounded-full blur-3xl transition-all duration-1000 ease-out pointer-events-none"
        style={{
          left: `calc(50% + ${mousePosition.x}px)`,
          top: `calc(50% + ${mousePosition.y}px)`,
          transform: 'translate(-50%, -50%)',
        }}
      ></div>

      {/* Animated Background Elements with Parallax */}
      <div 
        className="absolute top-20 left-10 opacity-20 animate-pulse transition-transform duration-1000"
        style={{ transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)` }}
      >
        <img src="/static/icons/shield_tick_blue.svg" alt="" className="w-16 h-16 animate-spin-slow" />
      </div>
      <div 
        className="absolute bottom-20 right-10 opacity-20 animate-pulse delay-300 transition-transform duration-1000"
        style={{ transform: `translate(${-mousePosition.x * 0.1}px, ${-mousePosition.y * 0.1}px)` }}
      >
        <img src="/static/icons/lock_blue.svg" alt="" className="w-16 h-16 animate-pulse" />
      </div>
      <div 
        className="absolute top-1/2 left-20 opacity-10 transition-transform duration-1000"
        style={{ transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)` }}
      >
        <img src="/static/icons/security_icon.svg" alt="" className="w-24 h-24" />
      </div>

      {/* Floating Icons with Parallax */}
      <div 
        className="absolute top-1/4 right-20 opacity-30 animate-bounce transition-transform duration-1000"
        style={{ transform: `translate(${-mousePosition.x * 0.15}px, ${mousePosition.y * 0.15}px)` }}
      >
        <img src="/static/icons/star_blue.svg" alt="" className="w-8 h-8" />
      </div>
      <div 
        className="absolute bottom-1/4 left-20 opacity-30 animate-bounce delay-500 transition-transform duration-1000"
        style={{ transform: `translate(${mousePosition.x * 0.15}px, ${-mousePosition.y * 0.15}px)` }}
      >
        <img src="/static/icons/blue-star.svg" alt="" className="w-8 h-8" />
      </div>

      <div className="relative z-10 max-w-5xl">
        {/* Icon Badge with Hover Effect */}
        <div className="flex justify-center mb-6 group">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-blue/20 via-blue/10 to-blue/20 backdrop-blur-md px-6 py-3 rounded-full border border-blue/30 hover:border-blue/60 hover:scale-110 hover:shadow-lg hover:shadow-blue/50 transition-all duration-500 cursor-pointer">
            <img 
              src="/static/icons/shield_tick_blue.svg" 
              alt="" 
              className="w-6 h-6 group-hover:rotate-12 transition-transform duration-500" 
            />
            <span className="text-blue text-sm font-semibold group-hover:text-white transition-colors">AI Security Framework</span>
          </div>
        </div>

        <p className="text-blue text-lg md:text-xl mb-4 font-semibold fade-in hover:scale-105 transition-transform duration-300 inline-block cursor-default">
          Securing the intelligence behind your AI — from data retrieval to decision.
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bebas mb-6 text-white leading-tight fade-in">
          AI Application Security Testing
          <br />
          <span className="text-blue hover:scale-110 inline-block transition-transform duration-300 cursor-default bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">
            (AIAST)
          </span>
        </h1>
        <p className="text-white/90 text-base md:text-lg lg:text-xl mb-8 leading-relaxed max-w-4xl mx-auto fade-in">
          Artificial Intelligence is now integral to business-critical systems from chatbots to SOC assistants and decision engines that not only process data but also reason, generate, and act. As traditional SAST and DAST fall short in testing this new layer of intelligence, Entersoft's AIAST (AI Application Security Testing) emerges as the next evolution in AppSec, purpose-built to secure LLM-powered, RAG-based, Agentic, API-driven, Supply Chain, and ML systems driving modern AI.
        </p>
        
        {/* Stats Row with Hover Effects */}
        <div className="flex flex-wrap justify-center gap-6 mb-8 fade-in">
          {[
            { text: 'OWASP LLM Top 10', icon: '/static/icons/check_icon.svg' },
            { text: 'NIST AI RMF 1.0', icon: '/static/icons/check_icon.svg' },
            { text: 'ISO/IEC 42001', icon: '/static/icons/check_icon.svg' },
          ].map((stat, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 hover:bg-gradient-to-r hover:from-blue/20 hover:to-accent-blue/20 hover:border-blue/50 hover:scale-110 hover:shadow-lg hover:shadow-blue/30 transition-all duration-500 cursor-pointer group"
            >
              <img 
                src={stat.icon} 
                alt="" 
                className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500" 
              />
              <span className="text-white text-sm group-hover:text-blue transition-colors font-medium">
                {stat.text}
              </span>
            </div>
          ))}
        </div>

        <button className="cyber-button inline-block fade-in hover:scale-110 hover:shadow-2xl hover:shadow-blue/50 transition-all duration-500 relative group">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span className="relative z-10">Request AI audit</span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue to-accent-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
        </button>
      </div>

      {/* Scroll Indicator with Pulse */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer group">
        <div className="relative">
          <img 
            src="/static/icons/scroll_arrow.svg" 
            alt="Scroll" 
            className="w-6 h-6 group-hover:scale-125 transition-transform duration-300" 
          />
          <div className="absolute inset-0 bg-blue/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
        </div>
      </div>
    </header>
  )
}

export default Header
