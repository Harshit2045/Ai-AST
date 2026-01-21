import React, { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const TestingWorkflow = () => {
  const [activeStep, setActiveStep] = useState(null)
  const [ref, isVisible] = useScrollAnimation(0.1)

  const steps = [
    {
      number: '01',
      title: 'Architecture Review & Threat Modeling',
      description: 'Map AI data flows, trust boundaries, and third-party dependencies.',
      icon: '/static/icons/target.svg',
    },
    {
      number: '02',
      title: 'Attack Surface Discovery',
      description: 'Identify RAG, LLM, and agent interfaces exposed to users or APIs.',
      icon: '/static/icons/security_icon.svg',
    },
    {
      number: '03',
      title: 'Adversarial Testing',
      description: 'Simulate prompt injections, data poisoning, and model abuse.',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      number: '04',
      title: 'Vulnerability Validation',
      description: 'Execute controlled attacks and analyze LLM behavior changes.',
      icon: '/static/icons/check_icon.svg',
    },
    {
      number: '05',
      title: 'Remediation & Retesting',
      description: 'Recommend fix steps and validate improvements.',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      number: '06',
      title: 'Governance Mapping',
      description: 'Generate evidence aligned with OWASP & ISO standards.',
      icon: '/static/icons/check_icon.svg',
    },
  ]

  return (
    <section 
      ref={ref}
      className={`bg-dark-blue py-20 px-6 md:px-12 lg:px-24 relative transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{
        backgroundImage: 'url(https://d2ghx8biuioax8.cloudfront.net/main-website-images/aiast-point-img.png)',
        backgroundSize: '500px',
        backgroundPosition: 'left bottom',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AIAST</span> Testing Workflow
            </h2>
            <p className="text-white/90 text-lg leading-relaxed">
              AIAST Testing Workflow ensures end-to-end security validation across all AI system layers.
              It systematically analyzes prompts, data retrieval, and model interactions for vulnerabilities.
              Each stage is tested for integrity, privacy, and resilience against AI-specific threats.
            </p>
          </div>
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                className={`flex items-start gap-4 p-4 rounded-lg transition-all duration-500 relative group cursor-pointer transform ${
                  activeStep === index 
                    ? 'bg-gradient-to-r from-darker-blue/80 to-darker-blue/50 scale-105 shadow-2xl shadow-blue/20 z-10' 
                    : 'hover:bg-darker-blue/50'
                }`}
                style={{
                  transform: activeStep === index ? 'scale(1.02) translateX(10px)' : 'scale(1)',
                }}
              >
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className={`absolute left-8 top-16 w-0.5 h-full transition-all duration-500 ${
                    activeStep === index ? 'bg-blue h-full' : 'bg-accent-blue/20 group-hover:bg-accent-blue/40'
                  }`}></div>
                )}
                
                {/* Step Icon */}
                <div className="relative z-10">
                  <div className={`bg-accent-blue/20 p-3 rounded-lg transition-all duration-500 border-2 ${
                    activeStep === index 
                      ? 'bg-blue/40 border-blue scale-110 shadow-lg shadow-blue/50' 
                      : 'border-accent-blue group-hover:bg-accent-blue/30 group-hover:scale-105'
                  }`}>
                    <span className={`font-bebas text-xl block transition-colors duration-300 ${
                      activeStep === index ? 'text-white' : 'text-blue'
                    }`}>
                      {step.number}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`absolute top-12 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
                      activeStep === index ? 'opacity-100 scale-125' : 'opacity-50'
                    }`}>
                      <img src="/static/icons/header_right_arrow.svg" alt="" className="w-4 h-4 rotate-90" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 relative z-10">
                  <div className="flex items-center mb-2">
                    <img 
                      src={step.icon} 
                      alt="" 
                      className={`w-4 h-4 mr-2 transition-all duration-500 ${
                        activeStep === index ? 'opacity-100 scale-125' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                    <h3 className={`font-bold text-lg transition-colors duration-300 ${
                      activeStep === index ? 'text-blue' : 'text-white group-hover:text-blue'
                    }`}>
                      {step.title}
                    </h3>
                  </div>
                  <p className={`text-sm leading-relaxed transition-all duration-300 ${
                    activeStep === index ? 'text-white' : 'text-white/80'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestingWorkflow
