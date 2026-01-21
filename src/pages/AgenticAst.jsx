import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AgenticAst = () => {
  const [hoveredRisk, setHoveredRisk] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const risks = [
    {
      title: 'Prompt-to-Action Manipulation',
      description: 'Alters execution behavior through malicious prompts',
      icon: '/static/icons/code.svg',
      severity: 'High',
    },
    {
      title: 'Tool Abuse',
      description: 'Malicious inputs or tool responses exploit vulnerabilities',
      icon: '/static/icons/warning_icon.svg',
      severity: 'Critical',
    },
    {
      title: 'Privilege Escalation',
      description: 'Unauthorized access across integrated systems',
      icon: '/static/icons/lock_blue.svg',
      severity: 'Critical',
    },
    {
      title: 'Unauthorized Actions',
      description: 'Actions triggered without proper approval',
      icon: '/static/icons/shield_tick_blue.svg',
      severity: 'High',
    },
    {
      title: 'Infinite Execution Loops',
      description: 'Operational or financial damage from runaway processes',
      icon: '/static/icons/refresh.svg',
      severity: 'High',
    },
  ]

  const appliesTo = [
    {
      title: 'SOC Auto-Remediation Agents',
      description: 'Security operations automation',
      icon: '/static/icons/security_icon.svg',
    },
    {
      title: 'DevOps Automation',
      description: 'Infrastructure and deployment bots',
      icon: '/static/icons/terminal.svg',
    },
    {
      title: 'AI Copilots',
      description: 'Workflow-triggering assistants',
      icon: '/static/icons/light_bulb_blue.svg',
    },
    {
      title: 'FinOps Agents',
      description: 'Cloud spend optimization systems',
      icon: '/static/icons/bar_chart.svg',
    },
    {
      title: 'ITSM Automation',
      description: 'Ticketing and service management',
      icon: '/static/icons/doc.svg',
    },
  ]

  const testingAreas = [
    {
      title: 'Tool API Permissions & Scopes',
      description: 'Verify proper access controls and scope limitations',
      icon: '/static/icons/lock_blue.svg',
    },
    {
      title: 'Approval Workflows',
      description: 'Test human-in-the-loop controls and escalation',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      title: 'Rate Limits & Safeguards',
      description: 'Prevent abuse and cost exhaustion',
      icon: '/static/icons/stopwatch.svg',
    },
    {
      title: 'Logging & Rollback',
      description: 'Audit trails and recovery mechanisms',
      icon: '/static/icons/doc.svg',
    },
  ]

  const workflow = [
    {
      step: '1',
      title: 'Understand Agent Capabilities',
      description: 'Map what your agent can do and must never do',
    },
    {
      step: '2',
      title: 'Analyze Agent Lifecycle',
      description: 'Inputs, decision logic, tool permissions, execution paths',
    },
    {
      step: '3',
      title: 'Simulate Attack Scenarios',
      description: 'Real-world adversarial conditions testing',
    },
    {
      step: '4',
      title: 'Validate Controls',
      description: 'Ensure agent remains controlled and predictable',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/static/icons/terminal.svg" alt="" className="absolute top-10 right-10 w-64 h-64 animate-pulse" />
          <img src="/static/icons/key.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48 animate-pulse delay-1000" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-darker-blue"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/icons/terminal.svg" alt="Agent AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">Agent AST — Autonomous & Agentic AI Security Testing</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Securing AI systems that don't just think — but <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">act</span>
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            Modern AI agents execute actions across enterprise environments. Traditional pentesting can't evaluate whether an AI agent can be
            manipulated into taking unauthorized or dangerous actions — because failures often look like "valid actions".
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request Agent AST Assessment
            </Link>
            <Link to="/llm-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Explore LLM AST
            </Link>
          </div>
        </div>
      </section>

      {/* What is Agent AST */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/code.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/key.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What is <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Agent AST</span>?
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                Agent AST is a specialized discipline under Entersoft's AI Application Security Testing (AIAST) framework.
                Where LLM AST secures reasoning and responses, and RAG AST secures retrieval and context — Agent AST secures how AI systems interact
                with tools, systems, and real-world operations.
              </p>
              <div className="bg-dark-blue/50 border border-blue/30 rounded-lg p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src="/static/icons/terminal.svg" alt="" className="w-32 h-32" />
                </div>
                <p className="text-white/90 text-lg relative z-10">
                  If your AI can <span className="text-blue font-semibold text-xl">do something</span>, not just say something — Agent AST applies.
                </p>
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
                <h3 className="text-2xl font-bebas mb-6 text-blue">Key Agentic AI Risks We Test</h3>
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
                      <div className={`absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 transition-opacity ${hoveredRisk === index ? 'opacity-100' : ''}`}></div>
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

      {/* Where Agent AST Applies */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Where <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Agent AST</span> Applies
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Any AI system that performs actions, not just generates responses
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appliesTo.map((item, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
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

      {/* How Agent AST Works */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                How <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Agent AST</span> Works
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                We start by understanding what your agent is allowed to do — and what it must never do.
                Then we analyze the full agent lifecycle: inputs, decision logic, tool permissions, execution paths, fail-safes, and human-in-the-loop controls.
                From there, we simulate real-world attack scenarios to determine whether your agent remains controlled, predictable, and safe under adversarial conditions.
              </p>
              <div className="space-y-4">
                {workflow.map((item, index) => (
                  <div key={index} className="bg-dark-blue/50 border border-white/20 rounded-lg p-5 flex items-start gap-4">
                    <div className="bg-blue/20 text-blue font-bebas text-2xl w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-white/70 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
              <h3 className="text-2xl font-bebas mb-6 text-blue">Testing Areas</h3>
              <div className="grid grid-cols-2 gap-4">
                {testingAreas.map((area, index) => (
                  <div
                    key={index}
                    className="bg-darker-blue border border-white/10 rounded-lg p-4 hover:border-blue/30 transition-all duration-300 group"
                  >
                    <div className="bg-blue/20 p-2 rounded-lg w-fit mb-3 group-hover:bg-blue/30 transition-colors">
                      <img src={area.icon} alt="" className="w-5 h-5" />
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">{area.title}</h4>
                    <p className="text-white/60 text-xs">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-darker-blue border border-blue/30 rounded-lg p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bebas mb-6">
              Built for <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Governance & Compliance</span>
            </h2>
            <p className="text-white/90 text-lg leading-relaxed max-w-4xl mx-auto mb-8">
              Agent AST aligns with OWASP LLM Top 10 (including Excessive Agency & Prompt Injection), NIST AI RMF, and ISO/IEC 42001 / 23894 —
              so findings translate into audit-ready evidence, not just technical notes.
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

export default AgenticAst
