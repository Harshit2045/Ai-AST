import React from 'react'

const DeliverablesSection = () => {
  const deliverables = [
    'AI Threat Model & Attack Surface Map',
    'AIAST Findings Report (severity, CVSS score, description, remediation)',
    'Proof-of-Concept Exploits & Test Harness',
    'Risk Register & 30-day Remediation Plan',
    'Compliance Mapping: OWASP + NIST + ISO',
    'Attestation Pack (for client sharing or audit readiness)',
  ]

  const industries = [
    'Fintech & Banking AI Agents',
    'Cybersecurity & SOC Automation Tools',
    'Healthcare AI Assistants',
    'EdTech & AI Tutors',
    'Retail Chatbots & Recommendation Engines',
    'Government AI Initiatives',
  ]

  return (
    <section className="bg-darker-blue py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bebas text-white text-center mb-12">
          <span className="text-blue">Entersoft</span> Delivering Excellence
          <br />
          <span className="text-blue">Across Industries</span>
        </h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-dark-blue/30 p-8 rounded-lg border border-white/10">
            <h2 className="text-2xl md:text-3xl font-bebas text-white mb-6">Deliverables</h2>
            <ul className="space-y-3 text-white/80 text-sm md:text-base">
              {deliverables.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-dark-blue/30 p-8 rounded-lg border border-white/10">
            <h2 className="text-2xl md:text-3xl font-bebas text-white mb-6">Industries We Serve</h2>
            <ul className="space-y-3 text-white/80 text-sm md:text-base">
              {industries.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DeliverablesSection

