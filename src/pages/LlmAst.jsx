import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const LlmAst = () => {
  const [hoveredItem, setHoveredItem] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const modelFailures = [
    {
      title: 'Misinterpret Malicious Prompts',
      description: 'Models that fail to recognize adversarial inputs',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Generate Unsafe Output',
      description: 'Non-compliant or harmful content generation',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Data Leakage',
      description: 'Sensitive data exposure including training data',
      icon: '/static/icons/lock_blue.svg',
    },
    {
      title: 'Prompt Injection',
      description: 'Vulnerability to jailbreak and overreliance attacks',
      icon: '/static/icons/code.svg',
    },
    {
      title: 'Policy Bypass',
      description: 'Moderation and safety boundary violations',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  const whatWeTest = [
    {
      title: 'Prompt Injection & Jailbreak Resistance',
      description: 'Testing model resilience against adversarial prompts',
      icon: '/static/icons/code.svg',
      color: 'from-blue/30 to-blue/10',
    },
    {
      title: 'Data Leakage Controls',
      description: 'Sensitive output detection and prevention',
      icon: '/static/icons/lock_blue.svg',
      color: 'from-accent-blue/30 to-accent-blue/10',
    },
    {
      title: 'Hallucination Risk',
      description: 'Adversarial input testing for false information',
      icon: '/static/icons/warning_icon.svg',
      color: 'from-orange-500/30 to-orange-500/10',
    },
    {
      title: 'Policy & Moderation',
      description: 'Refusal behavior and safety boundary testing',
      icon: '/static/icons/shield_tick_blue.svg',
      color: 'from-green-500/30 to-green-500/10',
    },
    {
      title: 'Model Manipulation',
      description: 'Decision-boundary and behavior testing',
      icon: '/static/icons/target.svg',
      color: 'from-purple-500/30 to-purple-500/10',
    },
  ]

  const testingApproach = [
    {
      phase: '1. Threat Modeling',
      description: 'Identify LLM-specific attack vectors and failure modes',
      icon: '/static/icons/security_icon.svg',
    },
    {
      phase: '2. Adversarial Testing',
      description: 'Systematic prompt injection and manipulation attempts',
      icon: '/static/icons/target.svg',
    },
    {
      phase: '3. Output Analysis',
      description: 'Content safety, leakage, and compliance verification',
      icon: '/static/icons/doc.svg',
    },
    {
      phase: '4. Remediation Guidance',
      description: 'Actionable fixes and guardrail recommendations',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section
        className="min-h-[80vh] flex items-center px-6 md:px-12 lg:px-24 py-20 relative overflow-hidden"
        style={{
          backgroundImage: 'url(/static/images/Aiast-header2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue/90 via-dark-blue/80 to-dark-blue/90"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-blue rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue/20 p-2 rounded-lg">
              <img src="/static/images/llm-ast-icon.png" alt="LLM AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">LLM AST — Large Language Model Security Testing</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Secure the reasoning engine that powers your <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            Traditional app testing can't detect cognitive threats in LLM behavior. LLM AST tests the model layer itself — prompts, outputs,
            decision boundaries, and moderation logic — to keep reasoning secure, aligned, and trustworthy.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request LLM AST Audit
            </Link>
            <Link to="/rag-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Explore RAG AST
            </Link>
          </div>
        </div>
      </section>

      {/* What is LLM AST */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/flower.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/target.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What is <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">LLM AST</span>?
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                LLM AST is a core module under Entersoft's AIAST umbrella. It focuses on the model layer — evaluating how your model behaves under
                real adversarial conditions (not just how your app routes requests).
              </p>
              <div className="bg-darker-blue border border-blue/30 rounded-lg p-6 mb-6">
                <p className="text-white/80 font-semibold mb-4">It identifies where your model may:</p>
                <div className="space-y-3">
                  {modelFailures.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <img src={item.icon} alt="" className="w-5 h-5 mt-1 flex-shrink-0" />
                      <span className="text-white/80">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-darker-blue border border-blue/30 rounded-lg p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src="/static/icons/light_bulb_blue.svg" alt="" className="w-32 h-32" />
                </div>
                <p className="text-white/90 text-lg relative z-10">
                  LLM AST ensures your AI behaves consistently, predictably, and safely — even under adversarial prompts.
                </p>
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-darker-blue border border-white/20 rounded-lg p-8">
                <h3 className="text-2xl font-bebas mb-6 text-blue">What We Test</h3>
                <div className="space-y-4">
                  {whatWeTest.map((item, index) => (
                    <div
                      key={index}
                      onMouseEnter={() => setHoveredItem(index)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`bg-dark-blue/50 border rounded-lg p-5 transition-all duration-300 cursor-pointer relative overflow-hidden ${
                        hoveredItem === index ? 'border-blue/50 scale-105 shadow-lg shadow-blue/20' : 'border-white/10'
                      }`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity ${hoveredItem === index ? 'opacity-100' : ''}`}></div>
                      <div className="flex items-start gap-4 relative z-10">
                        <div className={`bg-blue/20 p-2 rounded-lg transition-all duration-300 ${hoveredItem === index ? 'scale-110 rotate-6' : ''}`}>
                          <img src={item.icon} alt="" className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                          <p className="text-white/70 text-sm">{item.description}</p>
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
            Systematic methodology to identify and remediate LLM security vulnerabilities
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingApproach.map((item, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                    <img src={item.icon} alt="" className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bebas text-blue mb-2">{item.phase}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-12">
            Complementary <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/rag-ast"
              className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/images/rag-ast-icon.png" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">RAG AST</h3>
                <p className="text-white/70 text-sm">Secure retrieval and vector databases</p>
              </div>
            </Link>
            <Link
              to="/agentic-ast"
              className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/icons/terminal.svg" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">Agent AST</h3>
                <p className="text-white/70 text-sm">Secure autonomous AI actions</p>
              </div>
            </Link>
            <Link
              to="/ai-api-ast"
              className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src="/static/icons/lock_blue.svg" alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">AI API AST</h3>
                <p className="text-white/70 text-sm">Secure inference and abuse vectors</p>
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

export default LlmAst
