import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-[#0c0e0f] border-t border-[#FF3E1D]/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-[#FF3E1D]" />

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
              className="text-2xl font-extrabold uppercase tracking-tighter text-white block mb-4"
            >
              AL'Z <span className="text-[#FF3E1D] italic">AUTO</span>
            </a>
            <p className="text-[#9a9898] text-sm leading-relaxed mb-6">
              Precision Engineering &amp; Reliable Service for automotive enthusiasts who demand the best.
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-white hover:bg-[#FF3E1D] hover:border-[#FF3E1D] transition-all duration-300"
                aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://wa.me/27073299009" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300"
                aria-label="WhatsApp">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D] mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
                  className="block text-[#9a9898] hover:text-[#FF3E1D] transition-colors text-xs font-semibold uppercase tracking-wider"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D] mb-6">Find Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#FF3E1D] flex-shrink-0 mt-0.5" />
                <p className="text-[#9a9898] text-sm leading-relaxed">34a Central Avenue,<br />Eastleigh, Edenvale, 1609</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-[#FF3E1D] flex-shrink-0" />
                <a href="tel:+27073299009" className="text-[#9a9898] hover:text-white text-sm transition-colors">+27 073 299 2009</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-[#FF3E1D] flex-shrink-0" />
                <a href="mailto:allwynsewell@gmail.com" className="text-[#9a9898] hover:text-white text-sm transition-colors">allwynsewell@gmail.com</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={14} className="text-[#FF3E1D] flex-shrink-0 mt-0.5" />
                <p className="text-[#9a9898] text-sm">Mon–Fri: 07:30–17:30<br />Sat: 08:00–13:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#9a9898] text-xs font-bold tracking-tight text-center">
            © 2024 Al'z Auto. Precision Engineering &amp; Reliable Service. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#9a9898] hover:text-[#FF3E1D] transition-colors text-[10px] font-bold uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-[#9a9898] hover:text-[#FF3E1D] transition-colors text-[10px] font-bold uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
