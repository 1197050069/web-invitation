"use client"

import { motion } from "framer-motion"

export default function CoupleSection() {
  return (
    <section id="couple" className="py-20 px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <div className="text-center mb-16">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-4">
            Tanpa mengurangi rasa hormat dengan ini
          </p>
          <p className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara pernikahan kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="relative w-64 h-80 mx-auto mb-6 rounded-2xl overflow-hidden shadow-xl">
              <img src="/romantic-elegant-groom-portrait.jpg" alt="Rizky" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-4xl font-serif text-gray-800 mb-2">Rizky</h3>
            <h4 className="text-xl text-gray-700 font-medium mb-3">Rizky Pratama</h4>
            <p className="text-sm text-gray-500 mb-2">Jakarta</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Putra pertama dari
              <br />
              Bapak Ahmad Pratama & Ibu Siti Nurhaliza
            </p>
          </motion.div>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="relative w-64 h-80 mx-auto mb-6 rounded-2xl overflow-hidden shadow-xl">
              <img src="/romantic-elegant-bride-portrait.jpg" alt="Dinda" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-4xl font-serif text-gray-800 mb-2">Dinda</h3>
            <h4 className="text-xl text-gray-700 font-medium mb-3">Dinda Permatasari</h4>
            <p className="text-sm text-gray-500 mb-2">Jakarta</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Putri pertama dari
              <br />
              Bapak Budi Santoso & Ibu Dewi Kusuma
            </p>
          </motion.div>
        </div>

        {/* Decorative ampersand */}
        <div className="text-center -mt-8 mb-8">
          <span className="text-6xl font-serif text-rose-400">&</span>
        </div>
      </motion.div>
    </section>
  )
}
