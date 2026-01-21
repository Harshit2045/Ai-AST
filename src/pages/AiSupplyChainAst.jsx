import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AiSupplyChainAst = () => {
  const [hoveredItem, setHoveredItem] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const scope = [
    {
      title: 'Models',
      description: 'Provenance, integrity, and tamper resistance',
      icon: '/static/icons/tuner.svg',
      items: ['Model artifacts', 'Checkpoints', 'Weights', 'Architecture files'],
    },
    {
      title: 'Dependencies',
      description: 'Libraries, frameworks, plugins, agents, tools',
      icon: '/static/icons/chain_blue.svg',
      items: ['ML frameworks', 'AI libraries', 'Third-party plugins', 'Agent tools'],
    },
    {
      title: 'Data',
      description: 'Training sets, retrieval corpora, ingestion pipelines',
      icon: '/static/icons/doc.svg',
      items: ['Training datasets', 'Vector databases', 'Document repositories', 'Data pipelines'],
    },
    {
      title: 'Artifacts',
      description: 'Prompts, policies, guardrails, configs',
      icon: '/static/icons/code.svg',
      items: ['Prompt templates', 'Safety policies', 'Guardrail configs', 'System prompts'],
    },
    {
      title: 'Deployment Chain',
      description: 'CI/CD, registries, model hosting, keys',
      icon: '/static/icons/refresh.svg',
      items: ['CI/CD pipelines', 'Model registries', 'Hosting platforms', 'API keys'],
    },
  ]

  const risks = [
    {
      title: 'Compromised Model Artifacts',
      description: 'Backdoored checkpoints and malicious weights',
      icon: '/static/icons/warning_icon.svg',
      severity: 'Critical',
    },
    {
      title: 'Poisoned Datasets',
      description: 'Malicious documents and training data manipulation',
      icon: '/static/icons/warning_icon.svg',
      severity: 'Critical',
    },
    {
      title: 'Insecure Dependencies',
      description: 'Vulnerable third-party libraries and plugins',
      icon: '/static/icons/lock_blue.svg',
      severity: 'High',
    },
    {
      title: 'Credential Leakage',
      description: 'Secrets exposed in pipelines and build systems',
      icon: '/static/icons/key.svg',
      severity: 'Critical',
    },
    {
      title: 'Unverified Updates',
      description: 'Drift and unauthorized changes in production',
      icon: '/static/icons/refresh.svg',
      severity: 'High',
    },
  ]

  const testingApproach = [
    {
      phase: '1. Inventory & Mapping',
      description: 'Catalog all models, data, dependencies, and artifacts',
      icon: '/static/icons/doc.svg',
    },
    {
      phase: '2. Integrity Verification',
      description: 'Validate provenance, checksums, and signatures',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      phase: '3. Dependency Analysis',
      description: 'Scan for vulnerabilities and insecure components',
      icon: '/static/icons/security_icon.svg',
    },
    {
      phase: '4. Pipeline Security',
      description: 'Review CI/CD, access controls, and secrets management',
      icon: '/static/icons/chain_blue.svg',
    },
  ]

  const benefits = [
    {
      title: 'Prevent Backdoors',
      description: 'Detect compromised models before deployment',
      icon: '/static/icons/shield_tick_blue.svg',
    },
    {
      title: 'Ensure Integrity',
      description: 'Verify model provenance and authenticity',
      icon: '/static/icons/check_icon.svg',
    },
    {
      title: 'Reduce Risk',
      description: 'Identify vulnerable dependencies early',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Compliance Ready',
      description: 'Audit-ready evidence for regulations',
      icon: '/static/icons/doc.svg',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/static/icons/refresh.svg" alt="" className="absolute top-10 right-10 w-64 h-64 animate-pulse" />
          <img src="/static/icons/check_icon.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48 animate-pulse delay-1000" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-darker-blue"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/icons/shield_tick_blue.svg" alt="AI Supply Chain AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">AI Supply Chain AST</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Secure models, data, and dependencies across the <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AI supply chain</span>
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            AI systems rely on models, datasets, retrieval corpora, and third-party dependencies. A single compromised artifact can undermine
            the entire AI stack. AI Supply Chain AST validates integrity, provenance, and controls across your AI lifecycle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request AI Supply Chain AST
            </Link>
            <a
              href="/static/docs/AI-Supply-Chain-AST.pdf"
              target="_blank"
              rel="noreferrer"
              className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue"
            >
              <span></span><span></span><span></span><span></span>
              Download Supply Chain AST (PDF)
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
          <img src="/static/icons/refresh.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/check_icon.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            What We <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Cover</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Comprehensive assessment of your entire AI supply chain
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scope.map((item, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 transition-opacity ${hoveredItem === index ? 'opacity-100' : ''}`}></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={item.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">{item.title}</h3>
                  <p className="text-white/70 text-sm mb-3">{item.description}</p>
                  <div className="space-y-1">
                    {item.items.map((subItem, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-white/60 text-xs">
                        <div className="w-1 h-1 bg-blue rounded-full"></div>
                        <span>{subItem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risks We Test */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                Risks We <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Test</span>
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                AI Supply Chain AST identifies vulnerabilities across the entire AI development and deployment pipeline,
                ensuring that compromised artifacts don't make it into production.
              </p>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-darker-blue border border-white/20 rounded-lg p-8">
                <div className="space-y-4">
                  {risks.map((risk, index) => (
                    <div
                      key={index}
                      className="bg-dark-blue/50 border border-white/10 rounded-lg p-4 hover:border-blue/30 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="bg-blue/20 p-2 rounded-lg flex-shrink-0">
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

      {/* Testing Approach */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Our <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Testing Approach</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Systematic methodology to secure your AI supply chain
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingApproach.map((phase, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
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

      {/* Benefits */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-12">
            Key <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Benefits</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={benefit.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bebas text-white mb-2 group-hover:text-blue transition-colors">{benefit.title}</h3>
                  <p className="text-white/70 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </main>
  )
}

export default AiSupplyChainAst
