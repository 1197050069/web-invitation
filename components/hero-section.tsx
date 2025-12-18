"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const weddingDate = new Date("2025-10-12T08:00:00")

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = weddingDate.getTime() - new Date().getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <section className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-800 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        >
          <p className="text-sm uppercase tracking-[0.3em] mb-4 text-gray-400">Personalized For</p>
          <h2 className="text-5xl md:text-7xl font-serif mb-6 text-balance">You.</h2>
        </motion.div>
      </section>

      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/elegant-wedding-romantic-couple-portrait.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-slate-900" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white"
        >
          <p className="text-sm uppercase tracking-[0.3em] mb-6 text-rose-200">The Wedding Of</p>

          <h1 className="text-6xl md:text-8xl font-serif mb-4 text-balance">
            Rizky <span className="text-rose-300">&</span>
          </h1>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 text-balance">Dinda</h1>

          <div className="mt-6 space-y-2">
            <p className="text-xl md:text-2xl font-light tracking-wide">Minggu, 12 Oktober 2025</p>
          </div>

          <div className="mt-16 flex justify-center gap-6 max-w-2xl mx-auto flex-wrap">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center min-w-[80px]">
                <div className="text-5xl md:text-6xl font-bold mb-2">{item.value}</div>
                <div className="text-xs uppercase tracking-widest text-rose-200">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-lg md:text-xl leading-relaxed text-gray-700 italic text-pretty mb-4">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu
            sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
            sayang."
          </p>
          <p className="text-sm text-gray-500 font-medium">(QS. Ar-Rum: 21)</p>
        </motion.div>
      </section>
    </>
  )
}
