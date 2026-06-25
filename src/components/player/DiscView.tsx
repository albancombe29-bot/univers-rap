import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { albumGradient } from '../../utils/colors'
import { formatDuration } from '../../utils/waveform'
import type { Album } from '../../types'

interface Props {
  isOpen: boolean
  onClose: () => void
  album: Album
  relatedAlbums: Album[]
}

const DISC_R   = 90   // CD visual radius (disc diameter = 180px)
const ORBIT_R  = 160  // orbit arc radius from CD TOP center
const ALBUM_SZ = 64   // orbit album cover size

// Arc from 155° down to 25° — all albums appear ABOVE the CD
function getOrbitPos(index: number, total: number) {
  const t  = total <= 1 ? 0.5 : index / (total - 1)
  const deg = 155 - 130 * t              // 155° → 25°
  const rad = deg * (Math.PI / 180)
  const x   = Math.cos(rad) * ORBIT_R
  const y   = -Math.sin(rad) * ORBIT_R  // negative = upward on screen
  const centeredness = Math.sin(rad)
  const scale = 0.72 + centeredness * 0.36
  return { x, y, scale, zIndex: Math.round(centeredness * 8) + 1 }
}

export function DiscView({ isOpen, onClose, album, relatedAlbums }: Props) {
  const { currentTrack, isPlaying, play, pause, resume, next, prev, progress } = usePlayer()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const orbit = relatedAlbums.slice(0, 6)

  // Fixed bottom offsets (from viewport bottom) — reliable regardless of content reflow
  const CD_BOTTOM              = 200                 // CD disc bottom edge from viewport bottom
  const ORBIT_ANCHOR_FROM_BOTTOM = CD_BOTTOM + DISC_R * 2  // top of CD from bottom

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-hidden"
          style={{ backgroundColor: 'rgba(13,13,13,0.97)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          {/* Waveform background */}
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none flex items-end gap-[2px] px-4">
            {Array.from({ length: 120 }, (_, i) => (
              <div key={i} className="flex-1 bg-white rounded-t-sm"
                style={{ height: `${25 + Math.sin(i * 0.35 + 1) * 25 + Math.sin(i * 0.12) * 18}%` }} />
            ))}
          </div>

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-5 right-5 text-rap-muted hover:text-white transition-colors z-20">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Main stage — absolute layout for predictable positions */}
          <div className="absolute inset-0" onClick={e => e.stopPropagation()}>

            {/* ── Orbit albums ─────────────────────────────────────────── */}
            {orbit.map((a, i) => {
              const { x, y, scale, zIndex } = getOrbitPos(i, orbit.length)
              const isCurrent = currentTrack?.id === a.tracks[0]?.id && album.id === a.id
              // Explicit px positions — Framer Motion overrides CSS transform so we can't use translate()
              const elemBottom = ORBIT_ANCHOR_FROM_BOTTOM + Math.round(-y)
              const elemLeft   = `calc(50% + ${Math.round(x) - ALBUM_SZ / 2}px)`
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 280, damping: 22 }}
                  className="absolute cursor-pointer"
                  style={{ bottom: elemBottom, left: elemLeft, zIndex, transformOrigin: 'center center' }}
                  whileHover={{ scale: scale * 1.1 }}
                  onClick={() => play(a, a.tracks[0])}
                >
                  <div
                    className={`rounded-2xl shadow-xl border overflow-hidden ${
                      isCurrent ? 'border-rap-accent/80' : 'border-white/10 hover:border-white/30'
                    }`}
                    style={{ width: ALBUM_SZ, height: ALBUM_SZ, background: albumGradient(a.coverColors) }}
                  >
                    <div className="w-full h-full flex flex-col justify-end p-1.5">
                      <span className="text-[9px] text-white/90 font-bold leading-tight line-clamp-2">{a.title}</span>
                    </div>
                  </div>
                  <p className="text-center text-[9px] text-white/50 mt-0.5 leading-tight" style={{ width: ALBUM_SZ }}>
                    {a.artist}
                  </p>
                  <p className="text-center text-[9px] text-rap-muted" style={{ width: ALBUM_SZ }}>{a.year}</p>
                </motion.div>
              )
            })}

            {/* ── CD Disc ───────────────────────────────────────────────── */}
            <div className="absolute left-1/2 -translate-x-1/2 z-20"
              style={{ bottom: CD_BOTTOM }}>
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="rounded-full cd-disc shadow-2xl border border-white/20 relative"
                style={{ width: DISC_R * 2, height: DISC_R * 2 }}
              >
                <div className="absolute inset-0 rounded-full"
                  style={{ background: albumGradient(album.coverColors), opacity: 0.2 }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-[#0d0d0d] border border-white/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                </div>
              </motion.div>

              {/* Controls on CD */}
              <div className="absolute bottom-5 left-0 right-0 flex items-center justify-center gap-5">
                <button onClick={prev} className="text-white/50 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
                </button>
                <button onClick={() => isPlaying ? pause() : (currentTrack ? resume() : play(album))}
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform shadow-lg">
                  {isPlaying
                    ? <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    : <svg className="w-5 h-5 text-black ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  }
                </button>
                <button onClick={next} className="text-white/50 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
                </button>
              </div>
            </div>

            {/* ── Now playing ───────────────────────────────────────────── */}
            <div className="absolute left-0 right-0 text-center z-10" style={{ bottom: 160 }}>
              <motion.p key={currentTrack?.id}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className="text-base font-bold text-white">
                {currentTrack?.title ?? album.tracks[0].title}
              </motion.p>
              <p className="text-xs text-rap-muted mt-0.5">{album.artist} — {album.title}</p>
            </div>

            {/* ── Progress ──────────────────────────────────────────────── */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10" style={{ bottom: 120, width: 260 }}>
              <div className="h-1 bg-rap-border rounded-full overflow-hidden">
                <div className="h-full bg-white/90 rounded-full transition-all duration-300"
                  style={{ width: `${progress * 100}%` }} />
              </div>
              <div className="flex justify-between text-[10px] text-rap-muted mt-1">
                <span>{formatDuration(Math.floor((currentTrack?.duration ?? 0) * progress))}</span>
                <span>{formatDuration(currentTrack?.duration ?? 0)}</span>
              </div>
            </div>

            {/* ── Track list ────────────────────────────────────────────── */}
            <ul className="absolute left-1/2 -translate-x-1/2 z-10 space-y-0.5"
              style={{ bottom: 24, width: 260 }}>
              {album.tracks.map(t => {
                const isCurr = currentTrack?.id === t.id
                return (
                  <li key={t.id}>
                    <button onClick={() => play(album, t)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                        isCurr ? 'text-rap-accent bg-rap-accent/10' : 'text-white/50 hover:text-white hover:bg-white/5'
                      }`}>
                      <div className="flex items-center gap-2 min-w-0">
                        {isCurr && isPlaying ? (
                          <span className="flex gap-[2px] items-end flex-shrink-0">
                            {[0,1,2].map(k => (
                              <motion.span key={k} className="w-[2px] bg-rap-accent rounded-full block"
                                animate={{ height: ['8px','3px','8px'] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: k*0.18 }}
                                style={{ height: '8px' }} />
                            ))}
                          </span>
                        ) : (
                          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        )}
                        <span className="truncate">{t.title}</span>
                      </div>
                      <span className="flex-shrink-0 ml-2 tabular-nums">{formatDuration(t.duration)}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
