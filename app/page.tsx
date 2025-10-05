"use client"

import { useState, useRef } from "react"
import { StarMap, type StarMapRef } from "@/components/star-map"
import { ConstellationSidebar } from "@/components/constellation-sidebar"
import { ConstellationStoryPanel } from "@/components/constellation-story-panel"
import type { Constellation } from "@/lib/constellation-data"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Home() {
  const [selectedConstellation, setSelectedConstellation] = useState<Constellation | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const starMapRef = useRef<StarMapRef>(null)

  const handleSelectConstellation = (constellation: Constellation) => {
    setSelectedConstellation(constellation)
    starMapRef.current?.focusOnConstellation(constellation.id)
    setIsSidebarOpen(false)
  }

  const handleCloseStory = () => {
    setSelectedConstellation(null)
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="relative w-full h-screen flex">
        <Button
          variant="outline"
          size="icon"
          className="fixed top-4 left-4 z-50 md:hidden bg-background/95 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>

        <div
          className={`fixed md:relative inset-y-0 left-0 z-40 transform transition-transform duration-300 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <ConstellationSidebar
            onSelectConstellation={handleSelectConstellation}
            selectedConstellationId={selectedConstellation?.id}
          />
        </div>

        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />
        )}

        {/* Star Map */}
        <div className="flex-1 relative">
          <div className="absolute top-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-b from-background/80 to-transparent pointer-events-none z-10">
            <h1 className="text-3xl md:text-5xl font-serif text-center text-primary text-balance mt-8 md:mt-0">
              Star Devi
            </h1>
            <p className="text-center text-muted-foreground mt-2 text-sm md:text-base px-4">
              Select a constellation from the list to explore its story
            </p>
          </div>

          <StarMap ref={starMapRef} highlightedConstellationId={selectedConstellation?.id} />

          {selectedConstellation && (
            <ConstellationStoryPanel constellation={selectedConstellation} onClose={handleCloseStory} />
          )}
        </div>
      </div>
    </div>
  )
}
