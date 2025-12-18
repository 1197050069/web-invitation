"use client"

import { motion } from "framer-motion"

const timeline = [
  {
    phase: "First phase",
    title: "Pertemuan Takdir",
    description:
      "Benar kata mereka, takdir memang menjadi alasan pertemuan. Sebuah percakapan singkat, yang berujung, 'ada cerita apalagi?'",
    image: "/romantic-couple-first-meeting.jpg",
  },
  {
    phase: "Second phase",
    title: "Merangkai Kaca",
    description: "Seperti pecahan kaca, kami saling merangkai, menembus sekat hingga dekat.",
    image: "/romantic-couple-dating-2.jpg",
  },
  {
    phase: "Third phase",
    title: "Jatuh Cinta",
    description: "Jatuh cinta kali ini membuat merasa utuh dan tumbuh.",
    image: "/romantic-couple-dating-3.jpg",
  },
  {
    phase: "Fourth phase",
    title: "Keteduhan",
    description: "Ragu pernah jadi bayang, tapi keteduhan dan sandaran adalah penolong dalam genggaman.",
    image: "/romantic-couple-proposal-4.jpg",
  },
  {
    phase: "Final phase",
    title: "Berlayar Bersama",
    description:
      "Kini kami adalah tuan dan puan dengan sisi ego dan kosong yang bertapak di atas permulaan menuju tujuan. Bersama, Kami berlayar.",
    image: "/romantic-couple-wedding-5.jpg",
  },
]

export default function OurStory() {
  return (
    <section id="story" className="py-20 px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-gray-800 mb-4">
            Rizky <span className="text-rose-400">&</span> Dinda
          </h2>
          <p className="text-2xl font-light text-gray-600 tracking-wide">Story</p>
        </div>

        <div className="space-y-16">
          {timeline.map((item, index) => (
            <motion.div
              key={item.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
            >
              <div className="flex-1">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className={`flex-1 ${index % 2 === 0 ? "md:text-left" : "md:text-right"} space-y-3`}>
                <p className="text-sm text-rose-500 uppercase tracking-widest font-medium">{item.phase}</p>
                <h3 className="text-3xl font-serif text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-pretty">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
