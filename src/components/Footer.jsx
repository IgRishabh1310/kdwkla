import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

export default function Footer({ setActiveSection }) {
  const footerLinks = {
    Platform: [
      { label: 'Find Doctors', section: 'doctors' },
      { label: 'AI Assistant', section: 'ai-assistant' },
      { label: 'Prescriptions', section: 'prescriptions' },
      { label: 'Dashboard', section: 'dashboard' },
      { label: 'Pricing', section: 'pricing' }
    ],
    Specialties: [
      { label: 'Cardiologist', section: 'doctors' },
      { label: 'Dermatologist', section: 'doctors' },
      { label: 'Pediatrician', section: 'doctors' },
      { label: 'Orthopedic', section: 'doctors' },
      { label: 'General Physician', section: 'doctors' }
    ],
    Company: [
      { label: 'About Us', section: 'home' },
      { label: 'Careers', section: 'home' },
      { label: 'Partner With Us', section: 'pricing' },
      { label: 'Blog', section: 'home' },
      { label: 'Press', section: 'home' }
    ],
    Support: [
      { label: 'Help Center', section: 'home' },
      { label: 'Contact Us', section: 'home' },
      { label: 'Privacy Policy', section: 'home' },
      { label: 'Terms of Service', section: 'home' },
      { label: 'Cookie Policy', section: 'home' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: '#' },
    { icon: Twitter, label: 'Twitter', url: '#' },
    { icon: Instagram, label: 'Instagram', url: '#' },
    { icon: Linkedin, label: 'LinkedIn', url: '#' },
    { icon: Youtube, label: 'YouTube', url: '#' }
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="col-span-2">
            <div className="flex items-center mb-4">
              <Heart className="h-8 w-8 text-primary-500 fill-primary-500" />
              <span className="ml-2 text-2xl font-bold text-white">MedMap</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Making healthcare accessible, affordable, and convenient for everyone. Your health companion available 24/7.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a href="mailto:support@medmap.com" className="text-white hover:text-primary-500 transition-colors">
                    support@medmap.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <a href="tel:+911800123456" className="text-white hover:text-primary-500 transition-colors">
                    1800-123-456 (Toll Free)
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-400">Address</p>
                  <p className="text-white">Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => setActiveSection(link.section)}
                      className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-white font-semibold mb-2">Subscribe to Our Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get health tips, offers, and updates delivered to your inbox
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-500"
              />
              <button className="btn-primary whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Social Links & Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm">Follow us:</span>
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center">
              © {new Date().getFullYear()} MedMap. All rights reserved.
            </div>

            {/* Download Badges */}
            <div className="flex items-center space-x-3">
              <div className="bg-gray-800 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                <p className="text-xs text-gray-400">Download on</p>
                <p className="text-sm text-white font-semibold">App Store</p>
              </div>
              <div className="bg-gray-800 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                <p className="text-xs text-gray-400">Get it on</p>
                <p className="text-sm text-white font-semibold">Play Store</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-500 text-xs">
            <span className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-900 rounded-full flex items-center justify-center">
                <span className="text-green-400 font-bold">✓</span>
              </div>
              <span>ISO Certified</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center">
                <span className="text-blue-400 font-bold">🔒</span>
              </div>
              <span>HIPAA Compliant</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-900 rounded-full flex items-center justify-center">
                <span className="text-purple-400 font-bold">★</span>
              </div>
              <span>4.8/5 Rating</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-yellow-900 rounded-full flex items-center justify-center">
                <span className="text-yellow-400 font-bold">♥</span>
              </div>
              <span>50K+ Happy Patients</span>
            </span>
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-red-900 border-t border-red-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <p className="text-center text-white text-sm">
            <span className="font-semibold">Medical Emergency?</span> Call <a href="tel:108" className="underline font-bold">108</a> immediately or visit your nearest hospital
          </p>
        </div>
      </div>
    </footer>
  )
}
