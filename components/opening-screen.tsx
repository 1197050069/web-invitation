"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

interface OpeningScreenProps {
  onOpen: () => void
  guestName: string
}

export default function OpeningScreen({ onOpen, guestName }: OpeningScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          <div className="flex justify-center items-center gap-8 mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-rose-500/30 to-pink-500/30 border-2 border-rose-300/50 flex items-center justify-center backdrop-blur-sm"
            >
              <span className="text-3xl md:text-4xl font-serif text-rose-200">R</span>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-rose-300 font-serif"
            >
              &
            </motion.div>
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-pink-500/30 to-rose-500/30 border-2 border-rose-300/50 flex items-center justify-center backdrop-blur-sm"
            >
              <span className="text-3xl md:text-4xl font-serif text-rose-200">D</span>
            </motion.div>
          </div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-gray-400 uppercase tracking-[0.3em]"
            >
              Undangan Pernikahan
            </motion.p>

            {guestName ? (
              <>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-base text-gray-400"
                >
                  Kepada Yth.
                </motion.p>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="py-4 px-6 bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-rose-500/10 rounded-2xl border border-rose-300/30 backdrop-blur-sm"
                >
                  <p className="text-2xl md:text-3xl font-semibold text-white leading-tight">{guestName}</p>
                </motion.div>
              </>
            ) : (
              <>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-base text-gray-400"
                >
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </motion.p>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="py-4"
                >
                  <p className="text-2xl md:text-3xl font-semibold text-white">Tamu Undangan</p>
                </motion.div>
              </>
            )}
          </div>

          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 }}>
            <Button
              onClick={onOpen}
              size="lg"
              className="mt-8 bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600 border-2 border-rose-300/50 rounded-full px-10 py-7 text-base font-medium shadow-2xl shadow-rose-500/40 transition-all hover:scale-105 gap-2"
            >
              <Mail className="w-5 h-5" />
              Buka Undangan
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
