import React from 'react'

const CtaBanner = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 opacity-10">
        <img src="/static/icons/chain_blue.svg" alt="" className="w-64 h-64" />
      </div>
      <div className="absolute bottom-0 right-0 opacity-10">
        <img src="/static/icons/flower.svg" alt="" className="w-64 h-64" />
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/20 rounded-lg p-8 md:p-12 text-center relative overflow-hidden backdrop-blur-sm">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10">
              <img src="/static/icons/shield_tick_blue.svg" alt="" className="w-20 h-20 animate-pulse" />
            </div>
            <div className="absolute bottom-10 right-10">
              <img src="/static/icons/lock_blue.svg" alt="" className="w-20 h-20 animate-pulse delay-300" />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <img src="/static/icons/security_icon.svg" alt="" className="w-32 h-32" />
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-center mb-6">
              <div className="bg-blue/20 p-3 rounded-lg mb-4 md:mb-0 md:mr-4">
                <img 
                  src="https://d2ghx8biuioax8.cloudfront.net/main-website-images/warning_icon.svg" 
                  alt="Warning" 
                  className="w-12 h-12"
                />
              </div>
              <h2 className="text-3xl md:text-4xl font-bebas text-white">
                Get Started with AI Application Security Testing
              </h2>
            </div>
            
            <div className="flex items-center justify-center mb-6 space-x-4">
              <img src="/static/icons/check_icon.svg" alt="" className="w-6 h-6" />
              <p className="text-white/90 text-lg">
                Your AI is your competitive advantage.
              </p>
            </div>
            
            <div className="flex items-center justify-center mb-6 space-x-4">
              <img src="/static/icons/shield_tick_blue.svg" alt="" className="w-6 h-6" />
              <p className="text-white/90 text-lg">
                Make sure it's also your most secure asset.
              </p>
            </div>
            
            <div className="bg-blue/10 border border-blue/30 rounded-lg p-4 mb-8 inline-block">
              <p className="text-white font-semibold text-lg">
                <span className="text-blue font-bebas text-2xl">AIAST</span> because your model is your new attack surface.
              </p>
            </div>
            
            <button className="cyber-button inline-block text-lg px-8 py-4">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              AI Security Assessment
            </button>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <img src="/static/icons/star_blue.svg" alt="" className="w-5 h-5" />
                <span className="text-white/70 text-sm">13+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src="/static/icons/check_icon.svg" alt="" className="w-5 h-5" />
                <span className="text-white/70 text-sm">OWASP Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src="/static/icons/shield_tick_blue.svg" alt="" className="w-5 h-5" />
                <span className="text-white/70 text-sm">Enterprise Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner


