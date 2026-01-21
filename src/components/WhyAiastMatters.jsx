import React, { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const WhyAiastMatters = () => {
  const [hoveredThreat, setHoveredThreat] = useState(null)
  const [ref, isVisible] = useScrollAnimation(0.2)

  const threats = [
    {
      title: 'Prompt Injection',
      description: 'Attackers inject malicious instructions to bypass logic and policies.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Data Poisoning',
      description: 'Corrupt documents pollute retrieval results and model responses.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Hallucinations',
      description: 'Fabricated information misleads users and business processes.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Sensitive Data Leakage',
      description: 'Hidden PII or training data exposed through outputs.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Agent Abuse',
      description: 'Autonomous AI tools perform unauthorized actions.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Supply Chain Risks',
      description: 'Insecure libraries and models create unvetted dependencies.',
      icon: '/static/icons/warning_icon.svg',
    },
  ]

  return (
    <section 
      ref={ref}
      className={`py-20 px-6 md:px-12 lg:px-24 text-center relative transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{
        backgroundImage: 'url(https://d2ghx8biuioax8.cloudfront.net/main-website-images/aiast-block-wrapper-bg.png)',
        backgroundSize: '20%',
        backgroundPosition: 'left center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-bebas text-white mb-4">
          Why <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AIAST</span> Matters
        </h1>
        <p className="text-blue font-bold uppercase text-base md:text-lg mb-12">
          AI introduces an entirely new attack surface
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {threats.map((threat, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredThreat(index)}
              onMouseLeave={() => setHoveredThreat(null)}
              className={`bg-darker-blue/50 border border-accent-blue/30 p-6 rounded-lg relative group transition-all duration-500 overflow-hidden cursor-pointer transform ${
                hoveredThreat === index 
                  ? 'border-accent-blue scale-105 shadow-2xl shadow-accent-blue/30 z-20' 
                  : 'hover:border-accent-blue hover:shadow-lg hover:shadow-accent-blue/20'
              }`}
              style={{
                transform: hoveredThreat === index ? 'scale(1.05) translateY(-5px)' : 'scale(1)',
              }}
            >
              {/* Animated Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br from-accent-blue/30 via-accent-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Background Icon */}
              <div className={`absolute top-4 right-4 opacity-10 transition-all duration-500 ${
                hoveredThreat === index ? 'opacity-30 scale-150 rotate-12' : 'group-hover:opacity-20'
              }`}>
                <img src={threat.icon} alt="" className="w-16 h-16" />
              </div>
              
              {/* Glowing Effect */}
              <div 
                className={`absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500`}
                style={{
                  boxShadow: hoveredThreat === index ? '0 0 30px rgba(5, 133, 219, 0.6)' : 'none',
                }}
              ></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-3">
                  <div className={`bg-accent-blue/20 p-2 rounded-lg mr-3 transition-all duration-500 ${
                    hoveredThreat === index ? 'bg-accent-blue/40 scale-110 rotate-6 shadow-lg shadow-accent-blue/50' : 'group-hover:bg-accent-blue/30'
                  }`}>
                    <img 
                      src={threat.icon} 
                      alt="" 
                      className={`w-6 h-6 transition-all duration-500 ${
                        hoveredThreat === index ? 'scale-125' : ''
                      }`}
                    />
                  </div>
                  <h2 className={`text-xl font-bebas text-white transition-colors duration-300 ${
                    hoveredThreat === index ? 'text-blue' : ''
                  }`}>
                    {threat.title}
                  </h2>
                </div>
                <p className={`text-white/80 text-sm leading-relaxed transition-all duration-300 ${
                  hoveredThreat === index ? 'text-white' : ''
                }`}>
                  {threat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-white font-bold uppercase text-base md:text-lg underline mt-8 bg-gradient-to-r from-white via-blue to-white bg-clip-text text-transparent">
          AIAST identifies and mitigates all these vulnerabilities bringing structure, repeatability & compliance to AI security.
        </p>
      </div>
    </section>
  )
}

export default WhyAiastMatters
