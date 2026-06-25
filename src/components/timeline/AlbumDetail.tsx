import { motion, AnimatePresence } from 'framer-motion'
import type { Album } from '../../types'
import { albumGradient, albumAccent } from '../../utils/colors'
import { formatDuration } from '../../utils/waveform'
import { usePlayer } from '../../context/PlayerContext'

interface Props {
  album: Album | null
  onClose: () => void
  onOpenDisc: (album: Album) => void
}

export function AlbumDetail({ album, onClose, onOpenDisc }: Props) {
  const { play, currentTrack, isPlaying, pause } = usePlayer()

  return (
    <AnimatePresence>
      {album && (
        <motion.div
          key={album.id}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="relative bg-rap-card rounded-2xl border border-rap-border p-5 max-w-xs shadow-2xl"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-rap-muted hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <div
              className="w-14 h-14 rounded-xl flex-shrink-0 shadow-lg"
              style={{ background: albumGradient(album.coverColors) }}
            />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white leading-tight">{album.title.toUpperCase()}</h3>
              <p className="text-xs mt-0.5" style={{ color: albumAccent(album.coverColors) }}>
                {album.artist} · {album.year}
              </p>
              <p className="text-[10px] text-rap-muted mt-0.5 uppercase tracking-wider">{album.genre}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-white/70 leading-relaxed mb-3">{album.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {album.tags.map(tag => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/60">
                #{tag}
              </span>
            ))}
          </div>

          {/* Tracks */}
          <ul className="space-y-1 mb-3">
            {album.tracks.map(t => {
              const isCurrent = currentTrack?.id === t.id
              return (
                <li key={t.id}>
                  <button
                    onClick={() => isCurrent && isPlaying ? pause() : play(album, t)}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs transition-colors ${
                      isCurrent ? 'text-rap-accent bg-rap-accent/10' : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isCurrent && isPlaying ? (
                        <span className="flex gap-0.5">
                          {[0, 1, 2].map(i => (
                            <motion.span
                              key={i}
                              className="w-0.5 bg-rap-accent rounded-full"
                              animate={{ height: ['8px', '3px', '8px'] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                              style={{ height: '8px' }}
                            />
                          ))}
                        </span>
                      ) : (
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                      )}
                      <span className="truncate">{t.title}</span>
                    </div>
                    <span className="flex-shrink-0 ml-2 tabular-nums">{formatDuration(t.duration)}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* CTA */}
          <button
            onClick={() => onOpenDisc(album)}
            className="w-full text-xs text-rap-muted hover:text-white transition-colors border border-rap-border hover:border-white/30 rounded-lg py-1.5 flex items-center justify-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v9.28a4.39 4.39 0 00-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h3V3h-6z"/></svg>
            Ouvrir le lecteur
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
