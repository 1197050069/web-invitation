"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { X } from "lucide-react"

const photos = [
  "/romantic-wedding-couple-photo-1.jpg",
  "/romantic-wedding-couple-photo-2.jpg",
  "/romantic-wedding-couple-photo-3.jpg",
  "/romantic-wedding-couple-photo-4.jpg",
  "/romantic-wedding-couple-photo-5.jpg",
  "/romantic-wedding-couple-photo-6.jpg",
  "/romantic-wedding-couple-photo-7.jpg",
  "/romantic-wedding-couple-photo-8.jpg",
  "/romantic-wedding-couple-photo-9.jpg",
  "/romantic-wedding-couple-photo-10.jpg",
]

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 px-4 bg-slate-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-gray-800 mb-2">Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group shadow-md hover:shadow-xl transition-all"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img
                src={photo || "/placeholder.svg"}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Lightbox */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setSelectedPhoto(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selectedPhoto}
            alt="Selected"
            className="max-w-full max-h-full object-contain"
          />
        </motion.div>
      )}
    </section>
  )
}
