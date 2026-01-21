import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AiApiAst = () => {
  const [hoveredRisk, setHoveredRisk] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const risks = [
    {
      title: 'Inference Abuse & Model Probing',
      description: 'Systematic attempts to extract model behavior and parameters',
      icon: '/static/icons/target.svg',
      severity: 'High',
    },
    {
      title: 'Rate-Limit Bypass',
      description: 'Cost-exhaustion attacks and resource abuse',
      icon: '/static/icons/stopwatch.svg',
      severity: 'High',
    },
    {
      title: 'Auth & Scope Misconfigurations',
      description: 'Access control gaps on AI endpoints',
      icon: '/static/icons/lock_blue.svg',
      severity: 'Critical',
    },
    {
      title: 'Prompt Injection via API',
      description: 'Malicious inputs and tool responses',
      icon: '/static/icons/code.svg',
      severity: 'High',
    },
    {
      title: 'Data Leakage',
      description: 'Sensitive data in responses, logs, or traces',
      icon: '/static/icons/warning_icon.svg',
      severity: 'Critical',
    },
  ]

  const testingAreas = [
    {
      title: 'API Endpoint Security',
      description: 'Authentication, authorization, and input validation',
      icon: '/static/icons/lock_blue.svg',
    },
    {
      title: 'Rate Limiting',
      description: 'Cost controls and abuse prevention',
      icon: '/static/icons/stopwatch.svg',
    },
    {
      title: 'Output Filtering',
      description: 'Content safety and data leakage prevention',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      title: 'Logging & Monitoring',
      description: 'Audit trails and anomaly detection',
      icon: '/static/icons/doc.svg',
    },
  ]

  const recommendedCombos = [
    {
      scenario: 'Knowledge Copilot',
      modules: ['RAG AST', 'LLM AST', 'AI API AST'],
      icon: '/static/icons/light_bulb_blue.svg',
    },
    {
      scenario: 'ML-Only System',
      modules: ['ML AST', 'AI API AST'],
      icon: '/static/icons/tuner.svg',
    },
    {
      scenario: 'Public AI SaaS API',
      modules: ['Web/API Pentest', 'AI API AST'],
      icon: '/static/icons/lock_blue.svg',
    },
  ]

  const attackVectors = [
    {
      vector: 'Model Probing',
      description: 'Extract model capabilities and decision boundaries',
      icon: '/static/icons/target.svg',
    },
    {
      vector: 'Output Manipulation',
      description: 'Force unsafe or non-compliant responses',
      icon: '/static/icons/code.svg',
    },
    {
      vector: 'Cost Amplification',
      description: 'Exhaust resources through abuse',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      vector: 'Behavior Manipulation',
      description: 'Alter AI behavior through API inputs',
      icon: '/static/icons/security_icon.svg',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/static/icons/lock_blue.svg" alt="" className="absolute top-10 right-10 w-64 h-64 animate-pulse" />
          <img src="/static/icons/chain_blue.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48 animate-pulse delay-1000" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-darker-blue"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/icons/lock_blue.svg" alt="AI API AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">AI API AST — AI API Attack Surface Testing</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Secure inference and <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">abuse vectors</span> across AI APIs
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            AI exposed via APIs introduces unique risk: model probing, output-driven leakage, cost amplification, and behavior manipulation.
            AI API AST is designed to test AI endpoints like an adversary would — beyond standard API security checks.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request AI API AST
            </Link>
            <a
              href="/static/docs/AI-API-AST.pdf"
              target="_blank"
              rel="noreferrer"
              className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue"
            >
              <span></span><span></span><span></span><span></span>
              Download AI API AST (PDF)
            </a>
            <Link to="/ai-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Explore AI-AST Modules
            </Link>
          </div>
        </div>
      </section>

      {/* What We Test */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/chain_blue.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/security_icon.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What We <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Test</span>
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                AI API AST complements LLM AST, RAG AST and ML AST by securing the exposure layer.
                We test AI endpoints for vulnerabilities that traditional API security tools miss.
              </p>
              <div className="bg-dark-blue/50 border border-blue/30 rounded-lg p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src="/static/icons/lock_blue.svg" alt="" className="w-32 h-32" />
                </div>
                <p className="text-white/90 text-lg relative z-10">
                  AI API AST ensures your AI endpoints are secure, controlled, and resistant to abuse — not just functionally correct.
                </p>
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
                <h3 className="text-2xl font-bebas mb-6 text-blue">Key Risks We Test</h3>
                <div className="space-y-4">
                  {risks.map((risk, index) => (
                    <div
                      key={index}
                      onMouseEnter={() => setHoveredRisk(index)}
                      onMouseLeave={() => setHoveredRisk(null)}
                      className={`bg-darker-blue border rounded-lg p-4 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                        hoveredRisk === index ? 'border-blue/50 scale-105 shadow-lg shadow-blue/20' : 'border-white/10'
                      }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent opacity-0 transition-opacity ${hoveredRisk === index ? 'opacity-100' : ''}`}></div>
                      <div className="flex items-start gap-4 relative z-10">
                        <div className={`bg-blue/20 p-2 rounded-lg transition-all duration-300 ${hoveredRisk === index ? 'scale-110 rotate-6' : ''}`}>
                          <img src={risk.icon} alt="" className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-white font-semibold">{risk.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded ${
                              risk.severity === 'Critical' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                            }`}>
                              {risk.severity}
                            </span>
                          </div>
                          <p className="text-white/70 text-sm">{risk.description}</p>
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

      {/* Attack Vectors */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            AI-Specific <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Attack Vectors</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Unique threats that traditional API security testing doesn't cover
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attackVectors.map((vector, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={vector.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">{vector.vector}</h3>
                  <p className="text-white/70 text-sm">{vector.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing Areas */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-12">
            Comprehensive <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Testing Coverage</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingAreas.map((area, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={area.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bebas text-white mb-2 group-hover:text-blue transition-colors">{area.title}</h3>
                  <p className="text-white/70 text-sm">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Combinations */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Recommended <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Combinations</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            AI API AST works best when combined with other AI-AST modules for comprehensive coverage
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendedCombos.map((combo, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-8 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={combo.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bebas text-white mb-4 group-hover:text-blue transition-colors">{combo.scenario}</h3>
                  <div className="space-y-2">
                    {combo.modules.map((module, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-white/80 text-sm">
                        <img src="/static/icons/shield_tick_blue.svg" alt="" className="w-4 h-4" />
                        <span>{module}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-12">
            Related <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/web-api-pentest"
              className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/icons/code.svg" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">Web/API Pentest</h3>
                <p className="text-white/70 text-sm">Traditional API security testing</p>
              </div>
            </Link>
            <Link
              to="/llm-ast"
              className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/images/llm-ast-icon.png" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">LLM AST</h3>
                <p className="text-white/70 text-sm">Model layer security testing</p>
              </div>
            </Link>
            <Link
              to="/rag-ast"
              className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/images/rag-ast-icon.png" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">RAG AST</h3>
                <p className="text-white/70 text-sm">Retrieval layer security</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </main>
  )
}

export default AiApiAst
