import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const WhatIsAiast = () => {
  const [hoveredCard, setHoveredCard] = useState(null)
  const [ref, isVisible] = useScrollAnimation(0.2)

  const astTypes = [
    {
      name: 'RAG AST',
      icon: '/static/images/rag-ast-icon.png',
      description: 'RAG AST secures AI systems built on retrieval augmented generation pipelines protecting against data leakage, prompt injection, and manipulation attacks.',
      feature: 'Data Leakage Protection',
      bgPattern1: '/static/icons/chain_blue.svg',
      bgPattern2: '/static/icons/dots.svg',
      gradient: 'from-blue/30 via-blue/10 to-transparent',
      to: '/rag-ast',
      pdf: '/static/docs/RAG-AST.pdf',
    },
    {
      name: 'LLM AST',
      icon: '/static/images/llm-ast-icon.png',
      description: 'LLM AST secures applications powered by large language models protecting against prompt injection, data leakage, and model manipulation and attacks.',
      feature: 'Model Security',
      bgPattern1: '/static/icons/flower.svg',
      bgPattern2: '/static/icons/target.svg',
      gradient: 'from-accent-blue/30 via-accent-blue/10 to-transparent',
      to: '/llm-ast',
      pdf: '/static/docs/LLM-AST.pdf',
    },
    {
      name: 'Agentic AST',
      icon: '/static/icons/terminal.svg',
      description: 'Agentic AST secures autonomous AI agents and multi-agent systems protecting against unauthorized actions, agent manipulation, and orchestration attacks.',
      feature: 'Agent Orchestration Security',
      bgPattern1: '/static/icons/code.svg',
      bgPattern2: '/static/icons/key.svg',
      gradient: 'from-green-500/30 via-green-500/10 to-transparent',
      to: '/agentic-ast',
      pdf: '/static/docs/Agentic-AST.pdf',
    },
    {
      name: 'AI API AST',
      icon: '/static/icons/lock_blue.svg',
      description: 'AI API AST secures AI-powered APIs and endpoints protecting against API abuse, rate limiting bypasses, and AI-specific API vulnerabilities.',
      feature: 'API Endpoint Security',
      bgPattern1: '/static/icons/chain_blue.svg',
      bgPattern2: '/static/icons/security_icon.svg',
      gradient: 'from-purple-500/30 via-purple-500/10 to-transparent',
      to: '/ai-api-ast',
      pdf: '/static/docs/AI-API-AST.pdf',
    },
    {
      name: 'AI Supply Chain AST',
      icon: '/static/icons/shield_tick_blue.svg',
      description: 'AI Supply Chain AST secures the AI development pipeline protecting against compromised models, insecure dependencies, and supply chain attacks.',
      feature: 'Supply Chain Integrity',
      bgPattern1: '/static/icons/refresh.svg',
      bgPattern2: '/static/icons/check_icon.svg',
      gradient: 'from-orange-500/30 via-orange-500/10 to-transparent',
      to: '/ai-supply-chain-ast',
      pdf: '/static/docs/AI-Supply-Chain-AST.pdf',
    },
    {
      name: 'ML AST',
      icon: '/static/icons/light_bulb_blue.svg',
      description: 'ML AST secures machine learning models and training pipelines protecting against model poisoning, adversarial examples, and training data manipulation.',
      feature: 'ML Model Security',
      bgPattern1: '/static/icons/tuner.svg',
      bgPattern2: '/static/icons/target.svg',
      gradient: 'from-pink-500/30 via-pink-500/10 to-transparent',
      to: '/ml-ast',
      pdf: '/static/docs/ML-AST.pdf',
    },
  ]

  return (
    <section className="bg-dark-blue py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div 
            ref={ref}
            className={`space-y-6 slide-in-left transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h1 className="text-4xl md:text-5xl font-bebas text-white">
              What Is <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AIAST?</span>
            </h1>
            <p className="text-white/90 text-lg leading-relaxed">
              AIAST is an umbrella framework developed by Entersoft to extend security testing beyond code and APIs into the AI reasoning layer.
            </p>
            <ul className="space-y-3 text-white/80 text-base pl-8 list-disc">
              <li className="hover:text-blue transition-colors cursor-default">SAST finds issues in source code.</li>
              <li className="hover:text-blue transition-colors cursor-default">DAST scans runtime apps.</li>
              <li className="hover:text-blue transition-colors cursor-default">AIAST tests the intelligence layer the retrievers, vector databases, models, and agents that make decisions.</li>
            </ul>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-2xl slide-in-right group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
            <video 
              className="w-full h-auto rounded-lg transform group-hover:scale-105 transition-transform duration-500" 
              autoPlay 
              loop 
              muted
              playsInline
            >
              <source src="/static/images/Hero-Page-new.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bebas text-white text-center mb-12">
          It encompasses <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">six specialized verticals:</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {astTypes.map((ast, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`bg-darker-blue border border-white/20 p-6 rounded-lg transition-all duration-500 relative group overflow-hidden cursor-pointer transform ${
                hoveredCard === index 
                  ? 'border-blue/50 scale-105 shadow-2xl shadow-blue/20 z-20' 
                  : 'hover:border-blue/30 hover:scale-102'
              }`}
              style={{
                transform: hoveredCard === index ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
              }}
            >
              {/* Animated Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${ast.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Background Pattern */}
              <div className={`absolute top-0 right-0 opacity-10 transition-all duration-500 ${hoveredCard === index ? 'scale-150 rotate-12' : ''}`}>
                <img src={ast.bgPattern1} alt="" className="w-32 h-32" />
              </div>
              <div className={`absolute bottom-0 left-0 opacity-10 transition-all duration-500 ${hoveredCard === index ? 'scale-150 -rotate-12' : ''}`}>
                <img src={ast.bgPattern2} alt="" className="w-24 h-24" />
              </div>
              
              {/* Glowing Border Effect */}
              <div 
                className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                style={{
                  boxShadow: hoveredCard === index ? '0 0 40px rgba(31, 201, 242, 0.6)' : 'none',
                }}
              ></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className={`bg-blue/20 p-3 rounded-lg mr-3 transition-all duration-500 ${
                    hoveredCard === index ? 'bg-blue/40 scale-110 rotate-6 shadow-lg shadow-blue/50' : 'group-hover:bg-blue/30'
                  }`}>
                    <img 
                      src={ast.icon} 
                      alt={ast.name} 
                      className={`w-12 h-12 transition-all duration-500 ${
                        hoveredCard === index ? 'scale-110' : ''
                      }`}
                    />
                  </div>
                  <h2 className={`text-xl md:text-2xl font-bebas text-white transition-colors duration-300 ${
                    hoveredCard === index ? 'text-blue' : ''
                  }`}>
                    {ast.name}
                  </h2>
                </div>
                <p className={`text-white/80 text-sm leading-relaxed mb-4 transition-all duration-300 ${
                  hoveredCard === index ? 'text-white' : ''
                }`}>
                  {ast.description}
                </p>
                <div className={`flex items-center space-x-2 mb-4 transition-all duration-300 ${
                  hoveredCard === index ? 'translate-x-2' : ''
                }`}>
                  <img 
                    src="/static/icons/shield_tick_blue.svg" 
                    alt="" 
                    className={`w-4 h-4 transition-all duration-300 ${
                      hoveredCard === index ? 'scale-125' : ''
                    }`}
                  />
                  <span className="text-blue text-xs font-semibold">{ast.feature}</span>
                </div>
                <Link
                  to={ast.to}
                  className={`cyber-button text-sm w-full transition-all duration-300 inline-flex items-center justify-center ${
                    hoveredCard === index ? 'bg-blue text-dark-blue shadow-lg shadow-blue/50' : ''
                  }`}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  Explore {ast.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Link to="/ai-ast" className="cyber-button inline-flex items-center justify-center">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            Explore AI-AST Framework
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WhatIsAiast
