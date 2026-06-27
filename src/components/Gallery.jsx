import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { IMGS } from '../images'

const images = [
  { src: IMGS.diagnostics, span: 'col-span-2 row-span-2', alt: 'Workshop' },
  { src: IMGS.hero,        span: '', alt: 'Performance car' },
  { src: IMGS.workshop,    span: '', alt: 'Mechanic' },
  { src: IMGS.mechanic1,   span: '', alt: 'Team' },
  { src: IMGS.mechanic2,   span: '', alt: 'Allwyn Sewell' },
  { src: IMGS.mechanic3,   span: '', alt: 'Team member' },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="py-24 px-6 bg-[#0c0e0f]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="flex items-center justify-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
            <span className="w-6 h-px bg-[#FF3E1D]" />
            Our Work
            <span className="w-6 h-px bg-[#FF3E1D]" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            Workshop <span className="text-[#FF3E1D] italic">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              className={`relative overflow-hidden cursor-pointer group ${img.span}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              onClick={() => setSelected(img)}
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(100%)' }}
                whileHover={{ filter: 'grayscale(0%)', scale: 1.06 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-[#FF3E1D]/0 group-hover:bg-[#FF3E1D]/60 transition-all duration-400 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected.src}
              alt={selected.alt}
              className="max-w-4xl max-h-[80vh] object-contain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-6 right-6 bg-[#FF3E1D] text-white p-2 hover:brightness-110 transition-all"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
