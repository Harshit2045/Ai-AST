import React from 'react'

const WhyChooseEntersoft = () => {
  const features = [
    {
      title: 'AI DRIVEN SECURITY',
      description: 'Built on 13 years of ethical hacking, AppSec, and SOC experience.',
    },
    {
      title: 'End-to-End Coverage',
      description: 'From model endpoint testing to RAG vector DB validation.',
    },
    {
      title: 'Secure by OWASP',
      description: 'Built on OWASP LLM Top 10 and ML Top 10 foundations.',
    },
    {
      title: 'AI Governance Ready',
      description: 'Mapped to ISO/IEC 42001 and NIST AI RMF 1.0 for enterprise compliance.',
    },
    {
      title: 'AI Threat Library',
      description: 'Continuous threat intelligence from live AI attack simulations.',
    },
  ]

  return (
    <section className="bg-darker-blue py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bebas text-white mb-4">
          WHY CHOOSE ENTERSOFT <span className="text-blue">AIAST</span>
        </h1>
        <p className="text-blue font-bold uppercase text-base md:text-lg mb-12">
          AI-powered security that thinks ahead
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const icons = [
              '/static/icons/light_bulb_blue.svg',
              '/static/icons/target.svg',
              '/static/icons/shield_tick_blue.svg',
              '/static/icons/check_icon.svg',
              '/static/icons/security_icon.svg',
            ]
            return (
              <div
                key={index}
                className="bg-dark-blue/50 border border-white/10 p-6 rounded-lg hover:border-blue/50 hover:bg-dark-blue transition-all duration-300 group relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 opacity-5 group-hover:opacity-10 transition-opacity">
                  <img src={icons[index]} alt="" className="w-24 h-24" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-3">
                    <div className="bg-blue/20 p-2 rounded-lg mr-3 group-hover:bg-blue/30 transition-colors">
                      <img src={icons[index]} alt="" className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bebas text-white group-hover:text-blue transition-colors">
                      {feature.title}
                    </h2>
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
        <button className="cyber-button inline-block">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          TALK TO AN EXPERT
        </button>
      </div>
    </section>
  )
}

export default WhyChooseEntersoft

