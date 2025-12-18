"use client"

import { Home, Users, Calendar, ImageIcon, MessageCircle } from "lucide-react"

const navItems = [
  { icon: Home, label: "Cover", href: "#home" },
  { icon: Users, label: "Couple", href: "#couple" },
  { icon: Calendar, label: "Event", href: "#event" },
  { icon: ImageIcon, label: "Gallery", href: "#gallery" },
  { icon: MessageCircle, label: "Wishes", href: "#messages" },
]

export default function BottomNav() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg md:hidden">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollToSection(item.href)}
            className="flex flex-col items-center justify-center px-3 py-2 text-gray-600 hover:text-rose-500 transition-colors"
          >
            <item.icon className="w-5 h-5 mb-1" />
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
