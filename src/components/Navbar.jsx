import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Services', href: '#services' },
    { name: 'Why AIAST', href: '#why-aiast' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleSmoothScroll = (e, href) => {
    e.preventDefault()
    // Always anchor-scroll on the Home page. If we're not on home, navigate there first.
    if (location.pathname !== '/') {
      navigate('/' + href)
      setIsMenuOpen(false)
      return
    }

    const element = document.querySelector(href)
    if (!element) return
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-dark-blue/95 backdrop-blur-md border-b border-blue/30 shadow-lg shadow-blue/10' 
        : 'bg-dark-blue/80 backdrop-blur-sm border-b border-blue/10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Hover Effect */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="bg-blue/20 p-2 rounded-lg group-hover:bg-blue/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              <img
                src="/static/icons/security_icon.svg"
                alt="Entersoft"
                className="h-8 w-8 group-hover:rotate-12 transition-transform duration-300"
              />
            </div>
            <span className="text-white text-xl font-bold group-hover:text-blue transition-colors duration-300">
              ENTERSOFT
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/ai-ast"
              className="text-white/90 hover:text-blue transition-all duration-300 relative group py-2"
            >
              AI-AST
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-accent-blue group-hover:w-full transition-all duration-300"></span>
            </Link>
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-white/90 hover:text-blue transition-all duration-300 relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-accent-blue group-hover:w-full transition-all duration-300"></span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue/50 group-hover:w-full transition-all duration-300 delay-75"></span>
              </a>
            ))}
            <Link to="/#contact" className="cyber-button text-sm hover:scale-110 transition-transform duration-300 inline-flex items-center justify-center">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col space-y-1.5 p-2 group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2 bg-blue' : 'group-hover:bg-blue'}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'group-hover:bg-blue'}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2 bg-blue' : 'group-hover:bg-blue'}`}></span>
          </button>
        </div>

        {/* Mobile Menu with Animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-4 border-t border-white/10">
            <Link
              to="/ai-ast"
              className="block text-white/90 hover:text-blue transition-all duration-300 py-2 hover:translate-x-2 hover:pl-2"
              onClick={() => setIsMenuOpen(false)}
            >
              AI-AST
            </Link>
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="block text-white/90 hover:text-blue transition-all duration-300 py-2 hover:translate-x-2 hover:pl-2"
              >
                {item.name}
              </a>
            ))}
            <Link to="/#contact" className="cyber-button w-full text-sm inline-flex items-center justify-center" onClick={() => setIsMenuOpen(false)}>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
