import { createContext, useContext, useRef, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { Album, Track } from '../types'

interface PlayerCtx {
  currentAlbum: Album | null
  currentTrack: Track | null
  isPlaying: boolean
  progress: number
  duration: number
  play: (album: Album, track?: Track) => void
  pause: () => void
  resume: () => void
  seek: (ratio: number) => void
  next: () => void
  prev: () => void
}

const PlayerContext = createContext<PlayerCtx | null>(null)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentAlbum, setCurrentAlbum] = useState<Album | null>(null)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  // Keep a single <audio> element for the lifetime of the app
  useEffect(() => {
    const audio = new Audio()
    audioRef.current = audio

    const onTimeUpdate = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration)
    }
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onEnded = () => {
      setIsPlaying(false)
      setProgress(0)
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('ended', onEnded)
      audio.pause()
    }
  }, [])

  const play = useCallback((album: Album, track?: Track) => {
    const audio = audioRef.current
    if (!audio) return
    const t = track ?? album.tracks[0]
    setCurrentAlbum(album)
    setCurrentTrack(t)

    // If there's a real URL, load it; otherwise simulate playback
    if (t.audioUrl) {
      audio.src = t.audioUrl
      audio.play().catch(() => {/* blocked by browser policy */})
    } else {
      // Simulate progress for demo tracks without real audio
      setProgress(0)
    }
    setIsPlaying(true)
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }, [])

  const resume = useCallback(() => {
    if (!audioRef.current?.src) {
      setIsPlaying(true)
      return
    }
    audioRef.current?.play().catch(() => {})
    setIsPlaying(true)
  }, [])

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current
    if (audio?.duration) {
      audio.currentTime = audio.duration * ratio
    }
    setProgress(ratio)
  }, [])

  const next = useCallback(() => {
    if (!currentAlbum || !currentTrack) return
    const idx = currentAlbum.tracks.findIndex(t => t.id === currentTrack.id)
    const nextTrack = currentAlbum.tracks[idx + 1]
    if (nextTrack) play(currentAlbum, nextTrack)
  }, [currentAlbum, currentTrack, play])

  const prev = useCallback(() => {
    if (!currentAlbum || !currentTrack) return
    const idx = currentAlbum.tracks.findIndex(t => t.id === currentTrack.id)
    const prevTrack = currentAlbum.tracks[idx - 1]
    if (prevTrack) play(currentAlbum, prevTrack)
  }, [currentAlbum, currentTrack, play])

  return (
    <PlayerContext.Provider value={{ currentAlbum, currentTrack, isPlaying, progress, duration, play, pause, resume, seek, next, prev }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider')
  return ctx
}
