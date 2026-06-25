import { motion } from 'framer-motion'
import type { Album } from '../../types'
import { albumGradient } from '../../utils/colors'

interface Props {
  album: Album
  isSelected: boolean
  onClick: () => void
  delay?: number
}

export function AlbumCard({ album, isSelected, onClick, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 28 }}
      className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group"
      onClick={onClick}
    >
      {/* Cover */}
      <motion.div
        whileHover={{ scale: 1.06, y: -4 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shadow-lg border transition-all duration-200 ${
          isSelected ? 'border-rap-accent/80 shadow-rap-accent/20 shadow-xl' : 'border-white/10 group-hover:border-white/30'
        }`}
        style={{ background: albumGradient(album.coverColors) }}
      >
        {/* Grain texture overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.4\'/%3E%3C/svg%3E")' }}
        />
        {/* Album initial */}
        <div className="absolute inset-0 flex items-end p-2">
          <span className="text-[10px] font-bold text-white/90 leading-tight line-clamp-2">{album.title}</span>
        </div>
        {/* Play icon on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <svg className="w-8 h-8 text-white drop-shadow" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </motion.div>

      {/* Artist */}
      <p className={`text-xs font-semibold truncate max-w-[96px] sm:max-w-[112px] transition-colors ${isSelected ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
        {album.artist}
      </p>
    </motion.div>
  )
}
