import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Album } from '../../types'
import { AlbumCard } from './AlbumCard'
import { AlbumDetail } from './AlbumDetail'

interface Props {
  year: number | null
  albums: Album[]
  selectedAlbum: Album | null
  onSelectAlbum: (album: Album | null) => void
  onOpenDisc: (album: Album) => void
}

export function AlbumRow({ year, albums, selectedAlbum, onSelectAlbum, onOpenDisc }: Props) {
  const rowRef = useRef<HTMLDivElement>(null)

  return (
    <AnimatePresence>
      {year !== null && albums.length > 0 && (
        <motion.div
          key={year}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 32 }}
          className="overflow-hidden border-t border-rap-border"
        >
          <div className="px-6 py-5 flex gap-6 items-start relative">
            {/* Album cards */}
            <div ref={rowRef} className="flex gap-5 overflow-x-auto pb-2 flex-1">
              {albums.map((album, i) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  isSelected={selectedAlbum?.id === album.id}
                  delay={i * 0.06}
                  onClick={() => onSelectAlbum(selectedAlbum?.id === album.id ? null : album)}
                />
              ))}
            </div>

            {/* Detail card — floats to the right or below on mobile */}
            <div className="flex-shrink-0 hidden sm:block">
              <AlbumDetail
                album={selectedAlbum}
                onClose={() => onSelectAlbum(null)}
                onOpenDisc={onOpenDisc}
              />
            </div>
          </div>

          {/* Mobile detail: below the row */}
          <div className="px-4 pb-4 sm:hidden">
            <AlbumDetail
              album={selectedAlbum}
              onClose={() => onSelectAlbum(null)}
              onOpenDisc={onOpenDisc}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
