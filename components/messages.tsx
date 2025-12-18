"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

type Message = {
  name: string
  message: string
  time: string
  email?: string
}

const initialMessages: Message[] = [
  {
    name: "Sarah & Family",
    message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
    time: "2 jam yang lalu",
  },
  {
    name: "Ahmad Rizal",
    message: "Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fi khair. Selamat menikah!",
    time: "5 jam yang lalu",
  },
  {
    name: "Keluarga Besar Wijaya",
    message: "Selamat berbahagia! Semoga langgeng sampai maut memisahkan.",
    time: "1 hari yang lalu",
  },
]

export default function Messages() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const newMessage: Message = {
      name: formData.name,
      message: formData.message,
      time: "Baru saja",
      email: formData.email,
    }

    // Simulate API call delay
    setTimeout(() => {
      setMessages([newMessage, ...messages])
      setFormData({ name: "", email: "", message: "" })
      setIsSubmitting(false)
    }, 500)
  }

  return (
    <section id="messages" className="py-20 px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Friends Wishes</h2>
        </div>

        <Card className="p-8 mb-12 border-2 border-gray-100 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="msg-name" className="text-gray-700 font-medium">
                  Nama*
                </Label>
                <Input
                  id="msg-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Masukkan nama Anda"
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="msg-email" className="text-gray-700 font-medium">
                  Email
                </Label>
                <Input
                  id="msg-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Masukkan email Anda"
                  className="border-gray-300"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="msg-message" className="text-gray-700 font-medium">
                Pesan*
              </Label>
              <Textarea
                id="msg-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                placeholder="Tuliskan ucapan dan doa untuk kami..."
                rows={4}
                className="border-gray-300"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-6 bg-rose-500 hover:bg-rose-600 text-white border-0 rounded-full font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <p className="text-center text-gray-600 font-medium mb-6">{messages.length} Best Friends Wishes</p>

          <AnimatePresence mode="popLayout">
            {messages.map((msg, index) => (
              <motion.div
                key={`${msg.name}-${msg.time}-${index}`}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index < 3 ? index * 0.1 : 0 }}
                layout
              >
                <Card className="p-6 border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{msg.name}</h4>
                    <span className="text-xs text-gray-500">{msg.time}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{msg.message}</p>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-2 border-gray-300 text-gray-700 rounded-full px-8 py-5 bg-transparent"
            >
              Muat Lebih Banyak
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
