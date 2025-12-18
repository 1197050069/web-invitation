"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, MapPin } from "lucide-react"

const events = [
  {
    title: "Akad",
    date: "Minggu, 12 Oktober 2025",
    time: "08.00 - 10.00 WIB",
    location: "Gedung Joglo Belawan",
    address: "Jl. Ahmad Yani Gg. Sukarata Bawah, Cipaisan Purwakarta",
    mapUrl: "https://maps.app.goo.gl/dLWN2wpEzwmp48TV8",
  },
  {
    title: "Resepsi",
    date: "Minggu, 12 Oktober 2025",
    time: "10.00 - 15.00 WIB",
    location: "Gedung Joglo Belawan",
    address: "Jl. Ahmad Yani Gg. Sukarata Bawah, Cipaisan Purwakarta",
    mapUrl: "https://maps.app.goo.gl/dLWN2wpEzwmp48TV8",
  },
]

export default function EventDetails() {
  return (
    <section id="event" className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <div className="text-center mb-16">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-4">Wedding</p>
          <h2 className="text-5xl md:text-6xl font-serif text-gray-800 mb-4">Event</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="p-8 bg-white border-2 border-gray-100 hover:shadow-xl transition-all hover:border-rose-200">
                <h3 className="text-3xl font-serif text-gray-800 mb-8 text-center border-b pb-4">{event.title}</h3>

                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <div className="flex items-center justify-center gap-2 text-gray-700">
                      <Calendar className="w-5 h-5 text-rose-500" />
                      <p className="font-semibold text-lg">{event.date}</p>
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <div className="flex items-center justify-center gap-2 text-gray-700">
                      <Clock className="w-5 h-5 text-rose-500" />
                      <p className="font-medium">{event.time}</p>
                    </div>
                  </div>

                  <div className="text-center space-y-2 pt-4 border-t">
                    <div className="flex items-center justify-center gap-2 text-gray-800">
                      <MapPin className="w-5 h-5 text-rose-500 flex-shrink-0" />
                      <p className="font-semibold text-lg">{event.location}</p>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{event.address}</p>
                  </div>
                </div>

                <Button
                  className="w-full mt-8 bg-rose-500 hover:bg-rose-600 text-white border-0 rounded-full py-6 font-medium text-base"
                  onClick={() => window.open(event.mapUrl, "_blank")}
                >
                  Google Map
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
