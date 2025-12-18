"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { CheckCircle2 } from "lucide-react"

interface RsvpFormProps {
  guestName: string
}

export default function RsvpForm({ guestName }: RsvpFormProps) {
  const [formData, setFormData] = useState({
    name: guestName || "",
    attendance: "",
    guests: "1",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("RSVP Data:", formData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="rsvp" className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center border-2 border-green-200 bg-green-50">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-serif text-gray-800 mb-2">Terima Kasih!</h3>
            <p className="text-gray-600">Konfirmasi kehadiran Anda telah kami terima</p>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="rsvp" className="py-20 px-4 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Konfirmasi Kehadiran</h2>
          <p className="text-gray-600 leading-relaxed">
            Mohon kesediaannya untuk melakukan konfirmasi kehadiran, supaya kami bisa mempersiapkan kehadiran anda
            dengan baik.
          </p>
        </div>

        <Card className="p-8 border-2 border-gray-100 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 font-medium">
                Nama
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="Masukkan nama Anda"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-gray-700 font-medium">Konfirmasi</Label>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  type="button"
                  variant={formData.attendance === "hadir" ? "default" : "outline"}
                  onClick={() => setFormData({ ...formData, attendance: "hadir" })}
                  className={`w-full py-6 rounded-full font-medium ${
                    formData.attendance === "hadir"
                      ? "bg-green-500 hover:bg-green-600 text-white border-0"
                      : "border-2 border-gray-300 text-gray-700 hover:border-green-500"
                  }`}
                >
                  Bersedia Hadir
                </Button>
                <Button
                  type="button"
                  variant={formData.attendance === "tidak" ? "default" : "outline"}
                  onClick={() => setFormData({ ...formData, attendance: "tidak" })}
                  className={`w-full py-6 rounded-full font-medium ${
                    formData.attendance === "tidak"
                      ? "bg-red-500 hover:bg-red-600 text-white border-0"
                      : "border-2 border-gray-300 text-gray-700 hover:border-red-500"
                  }`}
                >
                  Belum Bisa Hadir
                </Button>
              </div>
            </div>

            {formData.attendance === "hadir" && (
              <div className="space-y-2">
                <Label htmlFor="guests" className="text-gray-700 font-medium">
                  Jumlah Hadir
                </Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="5"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  required
                  className="border-gray-300"
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full py-6 bg-rose-500 hover:bg-rose-600 text-white border-0 rounded-full font-medium text-base"
              disabled={!formData.attendance}
            >
              Kirim Konfirmasi
            </Button>
          </form>
        </Card>
      </motion.div>
    </section>
  )
}
