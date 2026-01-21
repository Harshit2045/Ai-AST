import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const RagAst = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null)
  const [ref1, isVisible1] = useScrollAnimation(0.2)
  const [ref2, isVisible2] = useScrollAnimation(0.2)

  const whatWeTest = [
    {
      title: 'Retriever & Context Pipeline Abuse',
      description: 'Testing retrieval manipulation, context poisoning, and pipeline bypass techniques',
      icon: '/static/icons/chain_blue.svg',
    },
    {
      title: 'Vector Database Security',
      description: 'Embedding leaks, access control gaps, and unauthorized data access',
      icon: '/static/icons/lock_blue.svg',
    },
    {
      title: 'Data Poisoning',
      description: 'Malicious document ingestion and training data manipulation',
      icon: '/static/icons/warning_icon.svg',
    },
    {
      title: 'Prompt Injection',
      description: 'Direct and indirect prompt injection attacks on RAG systems',
      icon: '/static/icons/code.svg',
    },
    {
      title: 'Inference Misuse',
      description: 'Unsafe output generation driven by corrupted context',
      icon: '/static/icons/target.svg',
    },
  ]

  const deliverables = [
    {
      title: 'AI Threat Model',
      description: 'Comprehensive attack surface mapping',
      icon: '/static/icons/security_icon.svg',
    },
    {
      title: 'RAG AST Findings Report',
      description: 'Detailed severity, impact, and remediation guidance',
      icon: '/static/icons/doc.svg',
    },
    {
      title: 'Proof-of-Concept Exploits',
      description: 'Test harness and exploit demonstrations',
      icon: '/static/icons/code.svg',
    },
    {
      title: 'Risk Register',
      description: 'Prioritized remediation plan',
      icon: '/static/icons/bar_chart.svg',
    },
    {
      title: 'Compliance Mapping',
      description: 'Audit-ready evidence pack',
      icon: '/static/icons/shield_tick_blue.svg',
    },
  ]

  const alignment = [
    { name: 'OWASP LLM Top 10', icon: '/static/icons/shield_tick_blue.svg' },
    { name: 'OWASP ML Top 10', icon: '/static/icons/shield_tick_blue.svg' },
    { name: 'NIST AI RMF 1.0', icon: '/static/icons/shield_tick_blue.svg' },
    { name: 'ISO/IEC 42001:2023', icon: '/static/icons/shield_tick_blue.svg' },
    { name: 'ISO/IEC 23894:2023', icon: '/static/icons/shield_tick_blue.svg' },
  ]

  const useCases = [
    {
      title: 'Knowledge Copilots',
      description: 'Enterprise RAG systems powering internal knowledge bases',
      icon: '/static/icons/light_bulb_blue.svg',
    },
    {
      title: 'Customer Support AI',
      description: 'RAG-powered chatbots and support systems',
      icon: '/static/icons/terminal.svg',
    },
    {
      title: 'Document Intelligence',
      description: 'RAG systems analyzing and retrieving from document repositories',
      icon: '/static/icons/doc.svg',
    },
    {
      title: 'Research Assistants',
      description: 'Academic and research RAG applications',
      icon: '/static/icons/light_bulb_blue.svg',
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
              <img src="/static/images/rag-ast-icon.png" alt="RAG AST" className="w-10 h-10" />
            </div>
            <p className="text-blue font-semibold text-lg">RAG AST — Retrieval-Augmented Generation Security Testing</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-bebas leading-tight mb-6">
            Securing the bridge between <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">data</span> and intelligence
          </h1>
          <p className="text-white/90 text-xl max-w-4xl leading-relaxed mb-8">
            RAG pipelines feed LLMs with curated knowledge for accuracy and context — but the retrieval layer introduces new attack surfaces
            never covered by traditional SAST or DAST. RAG AST tests the intelligence layer that connects your data to your AI.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#contact" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request RAG Security Assessment
            </Link>
            <Link to="/ai-ast" className="cyber-button text-lg px-8 py-4 inline-flex items-center justify-center bg-darker-blue/50 hover:bg-darker-blue">
              <span></span><span></span><span></span><span></span>
              Explore AI-AST Framework
            </Link>
          </div>
        </div>
      </section>

      {/* What is RAG AST */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/static/icons/chain_blue.svg" alt="" className="absolute top-10 right-10 w-64 h-64" />
          <img src="/static/icons/dots.svg" alt="" className="absolute bottom-10 left-10 w-48 h-48" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div ref={ref1} className={`transition-all duration-1000 ${isVisible1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                What is <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">RAG AST</span>?
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                RAG AST is a specialized discipline within our AIAST framework. It inspects the intelligence layer — the retriever,
                vector database, and context pipeline — that supplies your LLM with data.
              </p>
              <div className="bg-darker-blue border border-blue/30 rounded-lg p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src="/static/icons/question_mark_blue.svg" alt="" className="w-32 h-32" />
                </div>
                <p className="text-white/90 text-lg relative z-10">
                  The question RAG AST answers: <span className="text-blue font-semibold text-xl">Can my RAG pipeline be tricked, poisoned, or exploited?</span>
                </p>
              </div>
            </div>
            <div ref={ref2} className={`transition-all duration-1000 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-darker-blue border border-white/20 rounded-lg p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10">
                  <img src="/static/icons/security_icon.svg" alt="" className="w-40 h-40" />
                </div>
                <h3 className="text-2xl font-bebas mb-6 text-blue">Key Focus Areas</h3>
                <div className="space-y-4 relative z-10">
                  {whatWeTest.map((item, index) => (
                    <div
                      key={index}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      className={`bg-dark-blue/50 border rounded-lg p-4 transition-all duration-300 cursor-pointer ${
                        hoveredFeature === index ? 'border-blue/50 scale-105 shadow-lg shadow-blue/20' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`bg-blue/20 p-2 rounded-lg transition-all duration-300 ${hoveredFeature === index ? 'scale-110 rotate-6' : ''}`}>
                          <img src={item.icon} alt="" className="w-6 h-6" />
                        </div>
                        <div>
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

      {/* Use Cases */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            Where <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">RAG AST</span> Applies
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            RAG AST is essential for any system that retrieves and uses external knowledge to power AI responses
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="bg-blue/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue/30 group-hover:scale-110 transition-all duration-300">
                  <img src={useCase.icon} alt="" className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bebas text-white mb-2 group-hover:text-blue transition-colors">{useCase.title}</h3>
                <p className="text-white/70 text-sm">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-dark-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bebas text-center mb-4">
            RAG AST <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Deliverables</span>
          </h2>
          <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            Comprehensive security assessment with actionable insights and remediation guidance
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((item, index) => (
              <div
                key={index}
                className="bg-darker-blue border border-white/20 rounded-lg p-6 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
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

      {/* Governance Alignment */}
      <section className="px-6 md:px-12 lg:px-24 py-20 bg-darker-blue relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bebas mb-6">
                Built for <span className="text-blue bg-gradient-to-r from-blue to-accent-blue bg-clip-text text-transparent">Governance</span>
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                RAG AST aligns with industry standards and frameworks, ensuring your security assessment translates into
                audit-ready evidence and compliance documentation.
              </p>
              <Link to="/ai-governance-audit" className="cyber-button inline-flex items-center justify-center">
                <span></span><span></span><span></span><span></span>
                Explore Governance Audit
              </Link>
            </div>
            <div className="bg-dark-blue/50 border border-white/20 rounded-lg p-8">
              <h3 className="text-2xl font-bebas mb-6 text-blue">Framework Alignment</h3>
              <div className="space-y-4">
                {alignment.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-dark-blue/30 rounded-lg hover:bg-dark-blue/50 transition-colors">
                    <img src={item.icon} alt="" className="w-6 h-6" />
                    <span className="text-white/90">{item.name}</span>
                  </div>
                ))}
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

export default RagAst
