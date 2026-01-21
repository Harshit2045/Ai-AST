import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AiGovernanceAudit = () => {
  const [hoveredItem, setHoveredItem] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const covers = [
    {
      title: 'AI Risk Identification',
      description: 'Comprehensive risk mapping and controls assessment',
      icon: '/static/icons/security_icon.svg',
    },
    {
      title: 'Policy & Guardrail Review',
      description: 'Safety, privacy, and approval policy evaluation',
      icon: '/static/icons/doc.svg',
    },
    {
      title: 'Evidence Generation',
      description: 'Audit-ready documentation for compliance teams',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      title: 'Governance Gaps',
      description: 'Remediation roadmap and gap analysis',
      icon: '/static/icons/bar_chart.svg',
    },
  ]

  const frameworks = [
    {
      name: 'OWASP LLM Top 10',
      description: 'Top 10 risks for LLM applications',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      name: 'OWASP ML Top 10',
      description: 'Top 10 risks for ML systems',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      name: 'NIST AI RMF 1.0',
      description: 'AI Risk Management Framework',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      name: 'ISO/IEC 42001',
      description: 'AI Management System standard',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      name: 'ISO/IEC 23894',
      description: 'AI risk management guidance',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  const auditPhases = [
    {
      phase: '1. Risk Assessment',
      description: 'Identify AI-specific risks and vulnerabilities',
      icon: '/static/icons/security_icon.svg',
    },
    {
      phase: '2. Controls Mapping',
      description: 'Map existing controls to framework requirements',
      icon: '/static/icons/bar_chart.svg',
    },
    {
      phase: '3. Gap Analysis',
      description: 'Identify gaps and compliance deficiencies',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      phase: '4. Evidence Pack',
      description: 'Generate audit-ready documentation',
      icon: '/static/icons/doc.svg',
    },
  ]

  const deliverables = [
    {
      title: 'Risk Register',
      description: 'Prioritized AI risk inventory',
      icon: '/static/icons/bar_chart.svg',
    },
    {
      title: 'Controls Matrix',
      description: 'Framework alignment mapping',
      icon: '/static/icons/check_icon.svg',
    },
    {
      title: 'Gap Analysis Report',
      description: 'Detailed remediation recommendations',
      icon: '/static/icons/doc.svg',
    },
    {
      title: 'Evidence Pack',
      description: 'Audit-ready compliance documentation',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/static/icons/doc.svg" alt="" className="absolute top-10 right-10 w-64 h-64 animate-pulse" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-darker-blue"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/icons/doc.svg" alt="AI Governance Audit" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">AI Governance Audit</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Compliance & risk readiness for enterprise <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            AI security is not only technical — it's governance. This audit maps risks, controls, and evidence against the standards enterprises
            already trust, so you can demonstrate readiness to regulators, customers, and auditors.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request Governance Audit
            </Link>
            <a
              href="/static/docs/Brochure.pdf"
              target="_blank"
              rel="noreferrer"
              className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue"
            >
              <span></span><span></span><span></span><span></span>
              Download Brochure (PDF)
            </a>
            <Link to="/ai-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Back to AI-AST Modules
            </Link>
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/doc.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What We <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Cover</span>
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                Comprehensive governance assessment covering risk identification, controls mapping, and compliance evidence generation
                for enterprise AI systems.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {covers.map((item, index) => (
                  <div
                    key={index}
                    onMouseEnter={() => setHoveredItem(index)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="bg-dark-blue/50 border border-white/20 rounded-lg p-5 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 transition-opacity ${hoveredItem === index ? 'opacity-100' : ''}`}></div>
                    <div className="relative z-10">
                      <div className="bg-blue/20 p-2 rounded-lg w-fit mb-3 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                        <img src={item.icon} alt="" className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bebas text-white mb-1 group-hover:text-blue transition-colors">{item.title}</h3>
                      <p className="text-white/70 text-xs">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
                <h3 className="text-2xl font-bebas mb-6 text-blue">Framework Alignment</h3>
                <div className="space-y-4">
                  {frameworks.map((framework, index) => (
                    <div
                      key={index}
                      className="bg-darker-blue border border-white/10 rounded-lg p-4 hover:border-blue/30 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <img src={framework.icon} alt="" className="w-6 h-6 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">{framework.name}</h4>
                          <p className="text-white/70 text-sm">{framework.description}</p>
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

      {/* Audit Phases */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Audit <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Methodology</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Systematic approach to governance assessment and compliance verification
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {auditPhases.map((phase, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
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

      {/* Deliverables */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Audit <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Deliverables</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Comprehensive documentation ready for auditors and compliance teams
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliverables.map((item, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={item.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bebas text-white mb-2 group-hover:text-blue transition-colors">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-darker-blue border border-blue/30 rounded-lg p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bebas mb-6">
              Why <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Governance</span> Matters
            </h2>
            <p className="text-white/90 text-lg leading-relaxed max-w-4xl mx-auto mb-8">
              As AI becomes regulated, enterprises need demonstrable evidence of risk management, controls, and compliance.
              AI Governance Audit translates technical security findings into audit-ready evidence that satisfies regulators,
              customers, and internal compliance teams.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-6">
                <h3 className="text-xl font-bebas text-blue mb-2">Regulatory Compliance</h3>
                <p className="text-white/70 text-sm">Meet NIST, ISO, and industry standards</p>
              </div>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-6">
                <h3 className="text-xl font-bebas text-blue mb-2">Customer Trust</h3>
                <p className="text-white/70 text-sm">Demonstrate security maturity</p>
              </div>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-6">
                <h3 className="text-xl font-bebas text-blue mb-2">Risk Management</h3>
                <p className="text-white/70 text-sm">Prioritize and remediate effectively</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </main>
  )
}

export default AiGovernanceAudit
