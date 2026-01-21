import React from 'react'
import { Link } from 'react-router-dom'
import CtaBanner from '../components/CtaBanner'

const AiAst = () => {
  const modules = [
    { name: 'Web / API Pentest', purpose: 'Secure AI-enabled applications', icon: '/static/icons/code.svg', to: '/web-api-pentest' },
    { name: 'RAG AST', purpose: 'Secure retrieval & vector databases', icon: '/static/images/rag-ast-icon.png', to: '/rag-ast' },
    { name: 'LLM AST', purpose: 'Secure prompts, outputs, reasoning', icon: '/static/images/llm-ast-icon.png', to: '/llm-ast' },
    { name: 'ML AST', purpose: 'Secure ML predictions & models', icon: '/static/icons/tuner.svg', to: '/ml-ast' },
    { name: 'Agent AST', purpose: 'Secure autonomous AI actions', icon: '/static/icons/terminal.svg', to: '/agentic-ast' },
    { name: 'AI API AST', purpose: 'Secure inference & abuse vectors', icon: '/static/icons/lock_blue.svg', to: '/ai-api-ast' },
    { name: 'AI Supply Chain', purpose: 'Secure models, data, dependencies', icon: '/static/icons/refresh.svg', to: '/ai-supply-chain-ast' },
    { name: 'AI Governance Audit', purpose: 'Compliance & risk readiness', icon: '/static/icons/doc.svg', to: '/ai-governance-audit' },
  ]

  const scenarios = [
    'AI Web Application: Web Pentest + LLM AST + RAG AST',
    'Knowledge Copilot / SOC AI: RAG AST + LLM AST + API AST',
    'ML-Only System: ML AST + API AST',
    'Autonomous Agents: Agent AST + LLM AST',
    'AI SaaS / Public API: API AST + Model AST',
    'Regulated Enterprise: Governance Audit + AI-AST modules',
    'Enterprise AI Ecosystem: Full AI-AST',
  ]

  const pricing = [
    { service: 'Traditional Web/App Pentest', price: '$4k – $8k' },
    { service: 'RAG AST', price: '$5k – $10k' },
    { service: 'LLM AST', price: '$5k – $12k' },
    { service: 'ML AST', price: '$6k – $12k' },
    { service: 'Agent AST', price: '$7k – $15k' },
    { service: 'AI API AST', price: '$5k – $9k' },
    { service: 'AI Supply Chain', price: '$4k – $8k' },
    { service: 'AI Governance Audit', price: '$6k – $15k' },
    { service: 'Full AI-AST (Enterprise)', price: '$20k – $50k+' },
  ]

  return (
    <main className="pt-24">
      {/* Hero */}
      <section
        className="min-h-[70vh] flex items-center px-6 md:px-12 lg:px-24 py-16 relative overflow-hidden"
        style={{
          backgroundImage: 'url(/static/images/Aiast-header2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-dark-blue/70"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="text-blue font-semibold mb-3">AI-AST™ (AI Application Security Testing)</p>
          <h1 className="text-4xl md:text-6xl font-bebas leading-tight">
            Secure the systems that <span className="text-blue">learn</span>, <span className="text-blue">reason</span>, retrieve, and act
          </h1>
          <p className="text-white/90 mt-5 max-w-4xl leading-relaxed">
            Modern applications no longer just process requests — they learn from data, reason with models, retrieve knowledge, and act autonomously.
            Traditional SAST and DAST were never designed to test AI behavior, model abuse, prompt manipulation, or autonomous decision risks.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/#contact" className="cyber-button inline-flex items-center justify-center">
              <span></span><span></span><span></span><span></span>
              Request AI-AST Assessment
            </Link>
            <a
              href="/static/docs/Brochure.pdf"
              target="_blank"
              rel="noreferrer"
              className="cyber-button inline-flex items-center justify-center"
            >
              <span></span><span></span><span></span><span></span>
              Download Brochure (PDF)
            </a>
            <a
              href="/static/docs/AI-AST.pdf"
              target="_blank"
              rel="noreferrer"
              className="cyber-button inline-flex items-center justify-center"
            >
              <span></span><span></span><span></span><span></span>
              Download AI-AST (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Definition */}
      <section className="px-6 md:px-12 lg:px-24 py-16 bg-dark-blue">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bebas">What is <span className="text-blue">AI-AST</span>?</h2>
            <p className="text-white/90 mt-4 leading-relaxed">
              AI-AST™ is Entersoft’s umbrella security framework designed to assess all AI-powered systems — not just the web layer.
            </p>
            <ul className="mt-6 space-y-2 text-white/80 list-disc pl-6">
              <li>LLM-powered applications</li>
              <li>Retrieval-Augmented Generation (RAG) systems</li>
              <li>Classical Machine Learning models</li>
              <li>Autonomous and agentic AI</li>
              <li>AI exposed via APIs</li>
              <li>AI governance and compliance controls</li>
            </ul>
          </div>
          <div className="bg-darker-blue border border-white/10 rounded-lg p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <img src="/static/icons/security_icon.svg" alt="" className="w-40 h-40" />
            </div>
            <h3 className="text-2xl font-bebas text-white">The AI Attack Surface</h3>
            <ul className="mt-4 space-y-2 text-white/80 list-disc pl-6 relative z-10">
              <li>Prompt and input manipulation</li>
              <li>Data poisoning and retrieval abuse</li>
              <li>Model extraction and inference misuse</li>
              <li>Autonomous action abuse</li>
              <li>Silent decision manipulation</li>
              <li>Compliance and governance gaps</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="px-6 md:px-12 lg:px-24 py-16 bg-darker-blue">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bebas text-center">
            AI-AST <span className="text-blue">Modules</span>
          </h2>
          <p className="text-white/80 text-center mt-3">
            Modular services — choose what you need, or run full AI-AST for enterprise ecosystems.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {modules.map((m) => (
              <Link
                key={m.name}
                to={m.to}
                className="bg-dark-blue/50 border border-white/10 rounded-lg p-5 hover:border-blue/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 opacity-5 group-hover:opacity-10 transition-opacity">
                  <img src={m.icon} alt="" className="w-28 h-28" />
                </div>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="bg-blue/20 p-2 rounded-lg group-hover:bg-blue/30 transition-colors">
                    <img src={m.icon} alt="" className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">{m.name}</p>
                    <p className="text-white/70 text-sm">{m.purpose}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="px-6 md:px-12 lg:px-24 py-16 bg-dark-blue">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bebas">Typical <span className="text-blue">Engagement Scenarios</span></h2>
            <p className="text-white/80 mt-3">Common customer scenarios (sales accelerator view).</p>
            <ul className="mt-6 space-y-2 text-white/80 list-disc pl-6">
              {scenarios.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div className="bg-darker-blue border border-white/10 rounded-lg p-6">
            <h3 className="text-2xl font-bebas text-white">Indicative Pricing (USD)</h3>
            <p className="text-white/70 text-sm mt-2">High-level ranges from our AI-AST rate card.</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-white/80">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Service</th>
                    <th className="py-2 font-semibold">Price Range</th>
                  </tr>
                </thead>
                <tbody className="text-white/75">
                  {pricing.map((p) => (
                    <tr key={p.service} className="border-t border-white/10">
                      <td className="py-2 pr-4">{p.service}</td>
                      <td className="py-2">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/60 text-xs mt-3">Final scope and cost depends on architecture, data sensitivity, integrations, and compliance needs.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </main>
  )
}

export default AiAst


