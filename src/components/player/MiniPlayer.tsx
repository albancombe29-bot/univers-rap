import { motion, AnimatePresence } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { albumGradient } from '../../utils/colors'

interface Props {
  onOpenDisc?: () => void
}

export function MiniPlayer({ onOpenDisc }: Props) {
  const { currentAlbum, currentTrack, isPlaying, pause, resume } = usePlayer()

  if (!currentAlbum || !currentTrack) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 40 }}
        className="flex items-center gap-3"
      >
        {/* Track info */}
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-white leading-tight line-clamp-1 max-w-[140px]">
            {currentTrack.title}
          </p>
          <p className="text-xs text-rap-muted">{currentAlbum.artist} / {currentAlbum.title.split(' ').slice(0, 2).join(' ')}</p>
        </div>

        {/* Play/pause + disc */}
        <div className="relative" onClick={onOpenDisc}>
          {/* Spinning CD */}
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
            className="w-11 h-11 rounded-full cd-disc shadow-lg cursor-pointer border border-white/10 overflow-hidden"
          >
            <div className="absolute inset-0 rounded-full" style={{ background: albumGradient(currentAlbum.coverColors), opacity: 0.7 }} />
            {/* Center hole */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-rap-bg border border-white/20" />
            </div>
          </motion.div>

          {/* Play/pause overlay */}
          <button
            onClick={e => { e.stopPropagation(); isPlaying ? pause() : resume() }}
            className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/50 rounded-full"
          >
            {isPlaying ? (
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
