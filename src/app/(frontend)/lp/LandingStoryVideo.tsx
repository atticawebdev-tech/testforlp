'use client'

import { Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { useRef, useState } from 'react'

const storyChapters = [
  {
    id: 'heritage',
    label: '01 · Gold Heritage',
    src: '/videos/hero-buying-heritage.mp4',
    title: 'Transparent Purity Check & Valuation',
  },
  {
    id: 'customer',
    label: '02 · Instant Cash',
    src: '/attica_kannada.mp4',
    title: 'Walk In With Gold, Walk Out With Cash',
  },
] as const

export function LandingStoryVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)

  const currentChapter = storyChapters[activeIndex]

  const handleSelectChapter = (index: number) => {
    setActiveIndex(index)
    setIsPlaying(true)
  }

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <div className="mt-7 w-full max-w-[500px] [perspective:1200px]">
      <div className="group relative overflow-hidden rounded-2xl border border-[#d49c16]/60 bg-[#2a0200]/90 p-2 shadow-[0_22px_50px_rgba(0,0,0,0.45)] transition-transform duration-500 [transform-style:preserve-3d] lg:[transform:rotateY(-4deg)_rotateX(2deg)] lg:hover:[transform:rotateY(0deg)_rotateX(0deg)]">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#ffd748]">
            <Sparkles className="h-3.5 w-3.5" />
            3D Gold Story
          </span>
          <div className="flex items-center gap-1.5">
            {storyChapters.map((chapter, index) => (
              <button
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  index === activeIndex
                    ? 'bg-[#ffd01a] text-[#2c1700]'
                    : 'border border-white/20 bg-white/10 text-white/85 hover:bg-white/20'
                }`}
                key={chapter.id}
                onClick={() => handleSelectChapter(index)}
                type="button"
              >
                {chapter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <video
            autoPlay
            className="h-full w-full object-cover"
            key={currentChapter.src}
            loop
            muted={isMuted}
            playsInline
            ref={videoRef}
            src={currentChapter.src}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold text-white">{currentChapter.title}</p>
            <div className="flex items-center gap-1.5">
              <button
                aria-label={isPlaying ? 'Pause story video' : 'Play story video'}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#cf0000]"
                onClick={togglePlay}
                type="button"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                aria-label={isMuted ? 'Unmute story video' : 'Mute story video'}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#cf0000]"
                onClick={toggleMute}
                type="button"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

