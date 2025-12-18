"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import OpeningScreen from "@/components/opening-screen"
import HeroSection from "@/components/hero-section"
import CoupleSection from "@/components/couple-section"
import EventDetails from "@/components/event-details"
import OurStory from "@/components/our-story"
import Gallery from "@/components/gallery"
import RsvpForm from "@/components/rsvp-form"
import WeddingGift from "@/components/wedding-gift"
import Messages from "@/components/messages"
import Footer from "@/components/footer"
import MusicPlayer from "@/components/music-player"
import BottomNav from "@/components/bottom-nav"

export default function WeddingInvitation() {
  const [isOpened, setIsOpened] = useState(false)
  const [guestName, setGuestName] = useState("")
  const searchParams = useSearchParams()

  useEffect(() => {
    const untuk = searchParams.get("untuk")
    if (untuk) {
      // Decode URL encoded characters (%20 for space, %26 for &, etc.)
      const decodedName = decodeURIComponent(untuk)
      // Replace underscores with spaces as fallback
      const formattedName = decodedName.replace(/_/g, " ")
      setGuestName(formattedName)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-background">
      {!isOpened ? (
        <OpeningScreen onOpen={() => setIsOpened(true)} guestName={guestName} />
      ) : (
        <>
          <MusicPlayer />
          <HeroSection />
          <CoupleSection />
          <EventDetails />
          <OurStory />
          <Gallery />
          <RsvpForm guestName={guestName} />
          <WeddingGift />
          <Messages />
          <Footer />
          <BottomNav />
        </>
      )}
    </div>
  )
}
