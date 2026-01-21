import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const MlAst = () => {
  const [hoveredAttack, setHoveredAttack] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const appliesTo = [
    {
      title: 'Credit Scoring & Financial Risk',
      description: 'Risk engines making critical financial decisions',
      icon: '/static/icons/bar_chart.svg',
    },
    {
      title: 'Fraud Detection',
      description: 'Transaction monitoring and anomaly detection',
      icon: '/static/icons/security_icon.svg',
    },
    {
      title: 'Recommendation Systems',
      description: 'Personalization and content ranking platforms',
      icon: '/static/icons/light_bulb_blue.svg',
    },
    {
      title: 'Pricing & Forecasting',
      description: 'Optimization models for business decisions',
      icon: '/static/icons/tuner.svg',
    },
    {
      title: 'Anomaly Detection',
      description: 'SOC, IoT, and industrial monitoring systems',
      icon: '/static/icons/target.svg',
    },
  ]

  const attacks = [
    {
      title: 'Evasion Attacks',
      description: 'Crafted inputs bypass detection systems',
      icon: '/static/icons/warning_icon.svg',
      severity: 'High',
    },
    {
      title: 'Data Poisoning',
      description: 'Training/inference data manipulation',
      icon: '/static/icons/warning_icon.svg',
      severity: 'Critical',
    },
    {
      title: 'Model Extraction',
      description: 'Inference abuse and model theft',
      icon: '/static/icons/lock_blue.svg',
      severity: 'High',
    },
    {
      title: 'Feature Manipulation',
      description: 'Bias amplification and adversarial features',
      icon: '/static/icons/code.svg',
      severity: 'Medium',
    },
    {
      title: 'Privacy Leakage',
      description: 'Training data exposure and inference attacks',
      icon: '/static/icons/lock_blue.svg',
      severity: 'Critical',
    },
  ]

  const securityAreas = [
    {
      title: 'Inference API Controls',
      description: 'Access controls and input validation',
      icon: '/static/icons/lock_blue.svg',
    },
    {
      title: 'Rate Limits & Cost Safety',
      description: 'Prevent abuse and cost exhaustion',
      icon: '/static/icons/stopwatch.svg',
    },
    {
      title: 'Traceability & Logging',
      description: 'Audit trails and decision tracking',
      icon: '/static/icons/doc.svg',
    },
    {
      title: 'Audit-Ready Evidence',
      description: 'Compliance documentation and reports',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  const testingPhases = [
    {
      phase: '1. Model Analysis',
      description: 'Understand model architecture and decision boundaries',
      icon: '/static/icons/tuner.svg',
    },
    {
      phase: '2. Adversarial Testing',
      description: 'Systematic evasion and manipulation attempts',
      icon: '/static/icons/target.svg',
    },
    {
      phase: '3. Data Pipeline Review',
      description: 'Training data integrity and feature engineering',
      icon: '/static/icons/chain_blue.svg',
    },
    {
      phase: '4. Inference Security',
      description: 'API security and output validation',
      icon: '/static/icons/lock_blue.svg',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/static/icons/tuner.svg" alt="" className="absolute top-10 right-10 w-64 h-64 animate-pulse" />
          <img src="/static/icons/target.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48 animate-pulse delay-1000" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-darker-blue"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/icons/light_bulb_blue.svg" alt="ML AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">ML AST — Machine Learning Application Security Testing</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Secure the models that make your most critical <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">decisions</span>
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            Machine learning systems quietly power approvals, fraud detection, scoring, ranking, and recommendations.
            Attackers don't need to break your app — they only need to manipulate model behavior. These failures often don't crash systems;
            they silently produce wrong decisions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request ML Security Assessment
            </Link>
            <Link to="/ai-api-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Explore AI API AST
            </Link>
          </div>
        </div>
      </section>

      {/* What is ML AST */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/tuner.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/target.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What is <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">ML AST</span>?
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                ML AST is a specialized discipline under Entersoft's AIAST framework. Where SAST examines source code and DAST tests runtime behavior,
                ML AST evaluates the intelligence layer: data pipelines, features, models, inference mechanisms, and output consumption.
              </p>
              <div className="bg-dark-blue/50 border border-blue/30 rounded-lg p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src="/static/icons/question_mark_blue.svg" alt="" className="w-32 h-32" />
                </div>
                <p className="text-white/90 text-lg relative z-10">
                  It answers one critical question: <span className="text-blue font-semibold text-xl">Can your ML system be manipulated to make the wrong decision?</span>
                </p>
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
                <h3 className="text-2xl font-bebas mb-6 text-blue">Attacks We Simulate</h3>
                <div className="space-y-4">
                  {attacks.map((attack, index) => (
                    <div
                      key={index}
                      onMouseEnter={() => setHoveredAttack(index)}
                      onMouseLeave={() => setHoveredAttack(null)}
                      className={`bg-darker-blue border rounded-lg p-4 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                        hoveredAttack === index ? 'border-blue/50 scale-105 shadow-lg shadow-blue/20' : 'border-white/10'
                      }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br from-pink-500/20 to-transparent opacity-0 transition-opacity ${hoveredAttack === index ? 'opacity-100' : ''}`}></div>
                      <div className="flex items-start gap-4 relative z-10">
                        <div className={`bg-blue/20 p-2 rounded-lg transition-all duration-300 ${hoveredAttack === index ? 'scale-110 rotate-6' : ''}`}>
                          <img src={attack.icon} alt="" className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-white font-semibold">{attack.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded ${
                              attack.severity === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                              attack.severity === 'High' ? 'bg-orange-500/20 text-orange-400' : 
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {attack.severity}
                            </span>
                          </div>
                          <p className="text-white/70 text-sm">{attack.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where ML AST Applies */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Where <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">ML AST</span> Applies
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Critical ML systems that make decisions affecting business, security, and user trust
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appliesTo.map((item, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={item.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Approach */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Our <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Testing Approach</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Comprehensive methodology covering model security, data integrity, and inference protection
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingPhases.map((phase, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={phase.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bebas text-blue mb-2">{phase.phase}</h3>
                  <p className="text-white/70 text-sm">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Beyond Model */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                Security Beyond the <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Model</span>
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                We assess the surrounding ecosystem too: inference APIs, access controls, rate limits, cost-exhaustion risks,
                logging/traceability, explainability controls, and readiness for regulatory and audit scrutiny.
                The goal is demonstrable impact — not theoretical risk.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {securityAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-darker-blue border border-white/20 rounded-lg p-5 hover:border-blue/30 transition-all duration-300 group"
                >
                  <div className="bg-blue/20 p-2 rounded-lg w-fit mb-3 group-hover:bg-blue/30 transition-colors">
                    <img src={area.icon} alt="" className="w-6 h-6" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{area.title}</h4>
                  <p className="text-white/60 text-xs">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-dark-blue/50 border border-blue/30 rounded-lg p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bebas mb-6">
              Built for <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Governance</span>
            </h2>
            <p className="text-white/90 text-lg leading-relaxed max-w-4xl mx-auto mb-8">
              ML AST aligns with OWASP ML Top 10, NIST AI RMF, and ISO/IEC 23894 + ISO/IEC 42001 — so results are defensible for engineering,
              security leadership, and auditors.
            </p>
            <Link to="/ai-governance-audit" className="cyber-button inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Explore Governance Audit
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </main>
  )
}

export default MlAst
