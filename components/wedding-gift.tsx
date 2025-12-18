"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Copy, Check, Gift, ChevronDown, ChevronUp } from "lucide-react"

const accounts = [
  {
    bank: "BCA",
    accountNumber: "2310657380",
    accountName: "Rizky Pratama",
  },
  {
    bank: "Bank Aladin Syariah",
    accountNumber: "50647914534",
    accountName: "Dinda Permatasari",
  },
  {
    bank: "BCA",
    accountNumber: "2310622446",
    accountName: "Dinda Permatasari",
  },
]

export default function WeddingGift() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section id="gift" className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-6">Wedding Gift</h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Doa Restu Anda merupakan karunia yang sangat berarti bagi kami. Dan jika memberi adalah ungkapan tanda kasih
            Anda, Anda dapat memberi kado melalui:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {accounts.map((account, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-2 border-gray-100 hover:border-rose-200 hover:shadow-lg transition-all">
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full text-left focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 rounded-lg"
                >
                  <div className="relative h-48 bg-gradient-to-br from-rose-100 to-pink-50 flex items-center justify-center">
                    <Gift className="w-16 h-16 text-rose-400" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="text-xl font-bold drop-shadow-lg">{account.bank}</h3>
                      <p className="text-sm opacity-90 drop-shadow">{account.accountName}</p>
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {expandedIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 space-y-4 bg-white">
                        <div className="text-center py-2 border-t-2 border-dashed border-gray-200">
                          <p className="text-sm text-gray-600 mb-2">Nomor Rekening</p>
                          <p className="text-2xl font-bold text-gray-800 tracking-wide">{account.accountNumber}</p>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full gap-2 bg-rose-500 hover:bg-rose-600 text-white border-0 rounded-full py-5 font-medium"
                          onClick={() => copyToClipboard(account.accountNumber, index)}
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check className="w-4 h-4" />
                              Tersalin!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Salin Rekening
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full py-2 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-sm text-gray-600"
                >
                  {expandedIndex === index ? (
                    <>
                      Tutup <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Lihat Rekening <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button
            variant="outline"
            className="border-2 border-rose-500 text-rose-500 hover:bg-rose-50 rounded-full px-8 py-6 font-medium bg-transparent"
          >
            Kirim Hadiah
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
