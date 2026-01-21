import React from 'react'

const OwaspAlignment = () => {
  return (
    <section className="bg-dark-blue py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6 text-right md:text-left">
          <h1 className="text-4xl md:text-5xl font-bebas text-white">
            OWASP LLM Top 10 <span className="text-blue">& AI Governance Alignment</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed">
            Entersoft's AIAST methodology maps directly to industry standards including
          </p>
          <ul className="space-y-3 text-white/80 text-base list-disc pl-8 text-left">
            <li>OWASP LLM Top 10 & ML Top 10 technical vulnerability coverage</li>
            <li>NIST AI RMF 1.0 risk identification and measurement</li>
            <li>ISO/IEC 42001 (2023) AI Management System controls</li>
            <li>ISO/IEC 23894 (2023) AI risk management guidance</li>
          </ul>
        </div>
        <div className="order-1 md:order-2 relative rounded-lg overflow-hidden shadow-2xl">
          <video 
            className="w-full h-auto rounded-lg" 
            autoPlay 
            loop 
            muted
            playsInline
          >
            <source src="https://d2ghx8biuioax8.cloudfront.net/main-website-images/aiast-llm.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}

export default OwaspAlignment

