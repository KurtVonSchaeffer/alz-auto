import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, User, CheckCircle } from 'lucide-react'

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export default function Contact() {
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
    setTimeout(() => setSent(false), 5000)
  }

  const contactItems = [
    { icon: <User size={18} />, label: 'Owner & Master Tech', value: 'Allwyn Sewell', href: null },
    { icon: <Phone size={18} />, label: 'Direct Line', value: '+27 073 299 2009', href: 'tel:+27073299009' },
    { icon: <Mail size={18} />, label: 'Email', value: 'allwynsewell@gmail.com', href: 'mailto:allwynsewell@gmail.com' },
    { icon: <MapPin size={18} />, label: 'Location', value: '34a Central Avenue, Eastleigh, Edenvale, 1609', href: 'https://maps.google.com/?q=34a+Central+Avenue+Eastleigh+Edenvale' },
  ]

  return (
    <section id="contact" ref={ref} className="py-24 px-6 bg-[#121415] border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="flex items-center justify-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
            <span className="w-6 h-px bg-[#FF3E1D]" />
            Book a Service
            <span className="w-6 h-px bg-[#FF3E1D]" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            Get In <span className="text-[#FF3E1D] italic">Touch</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <motion.div
            className="bg-[#1e2021] p-8 md:p-10 border border-white/10 shadow-2xl relative"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#FF3E1D]" />

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D]">Name *</label>
                  <input required type="text" placeholder="Your Name"
                    className="w-full bg-[#121415] border border-white/10 px-4 py-3 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-[#FF3E1D] transition-colors font-mono tracking-wider" />
                </div>
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D]">Phone *</label>
                  <input required type="tel" placeholder="+27 …"
                    className="w-full bg-[#121415] border border-white/10 px-4 py-3 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-[#FF3E1D] transition-colors font-mono tracking-wider" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D]">Email</label>
                <input type="email" placeholder="your@email.com"
                  className="w-full bg-[#121415] border border-white/10 px-4 py-3 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-[#FF3E1D] transition-colors font-mono tracking-wider" />
              </div>
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D]">Vehicle &amp; Service Needed</label>
                <input type="text" placeholder="e.g. 2019 BMW 320d — service + brakes"
                  className="w-full bg-[#121415] border border-white/10 px-4 py-3 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-[#FF3E1D] transition-colors font-mono tracking-wider" />
              </div>
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-[#FF3E1D]">Message</label>
                <textarea rows={4} placeholder="Any additional details…"
                  className="w-full bg-[#121415] border border-white/10 px-4 py-3 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-[#FF3E1D] transition-colors font-mono tracking-wider resize-none" />
              </div>

              <button type="submit" className="btn-3d w-full bg-[#FF3E1D] text-white text-sm font-bold py-4 uppercase tracking-widest hover:brightness-110 transition-all">
                Send Message
              </button>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 justify-center py-4 border border-[#FF3E1D]/30 bg-[#FF3E1D]/10"
                  >
                    <CheckCircle size={18} className="text-[#FF3E1D]" />
                    <p className="text-white font-bold uppercase tracking-wider text-xs">Message sent! We'll be in touch shortly.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            className="flex flex-col justify-center gap-8"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                className="flex items-start gap-5 group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="bg-[#FF3E1D] p-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300 text-white">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#9a9898] mb-1">{item.label}</h4>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="text-white font-bold hover:text-[#FF3E1D] transition-colors leading-relaxed">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-bold">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/27073299009?text=Hi%20Allwyn%2C%20I'd%20like%20to%20book%20my%20car%20in."
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold uppercase tracking-widest text-sm py-4 px-6 hover:brightness-110 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
            >
              <WhatsAppIcon />
              WhatsApp Us
            </motion.a>

            {/* Map */}
            <motion.div
              className="border border-white/10 overflow-hidden h-44"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              <iframe
                loading="lazy"
                allowFullScreen
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=34a+Central+Avenue+Eastleigh+Edenvale&output=embed&z=15"
                title="Al'z Auto location"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
