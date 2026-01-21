import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const services = [
    'AI AST',
    'AppSec',
    'VAPT',
    'Cybersecurity',
    'Managed Cloud Security',
  ]

  const resources = [
    'Blog',
    'Media',
    'FAQ',
    'Events',
    'Webinars',
  ]

  const company = [
    'About Us',
    'Team',
    'Clients',
    'Partners',
    'Careers',
  ]

  const socialLinks = [
    { name: 'LinkedIn', icon: '/static/icons/linkedin_outline.svg', href: '#' },
    { name: 'Twitter', icon: '/static/icons/twitter_outline.svg', href: '#' },
    { name: 'Instagram', icon: '/static/icons/instagram_outline.svg', href: '#' },
    { name: 'Facebook', icon: '/static/icons/fb_outline.svg', href: '#' },
    { name: 'YouTube', icon: '/static/icons/yt_outline.svg', href: '#' },
  ]

  return (
    <footer className="bg-darker-blue border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/static/icons/security_icon.svg" 
                alt="Entersoft" 
                className="h-10 w-10"
              />
              <span className="text-white text-xl font-bold">ENTERSOFT</span>
            </div>
            <p className="text-white/70 text-sm mb-6">
              Securing the intelligence behind your AI — from data retrieval to decision.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-blue/20 transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <img 
                    src={social.icon} 
                    alt={social.name}
                    className="w-5 h-5 filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-white/70 hover:text-blue transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a href="#" className="text-white/70 hover:text-blue transition-colors text-sm">
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Company</h3>
            <ul className="space-y-2">
              {company.map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-white/70 hover:text-blue transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/70 text-sm">
            © Entersoft Security {currentYear}
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-white/70 hover:text-blue transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-blue transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

