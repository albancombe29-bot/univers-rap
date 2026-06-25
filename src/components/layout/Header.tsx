import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MiniPlayer } from '../player/MiniPlayer'
import type { Album } from '../../types'

interface Props {
  onSearch: (q: string) => void
  searchResults: Album[]
  onSelectAlbum: (album: Album) => void
}

export function Header({ onSearch, searchResults, onSelectAlbum }: Props) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)

  const handleChange = (v: string) => {
    setQuery(v)
    onSearch(v)
  }

  const showDropdown = focused && query.length > 0 && searchResults.length > 0

  return (
    <header className="relative flex items-center justify-center px-6 py-4 z-30">
      {/* Search bar */}
      <div className="relative w-full max-w-xl">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-rap-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher..."
            value={query}
            onChange={e => handleChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            className="w-full bg-[#1a1a1a] text-white placeholder-rap-muted rounded-full py-2.5 pl-11 pr-5 text-sm outline-none border border-rap-border focus:border-rap-accent/50 transition-colors"
          />
        </div>

        <AnimatePresence>
          {showDropdown && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 right-0 mt-2 bg-rap-surface border border-rap-border rounded-xl overflow-hidden z-50 shadow-xl"
            >
              {searchResults.map(album => (
                <li key={album.id}>
                  <button
                    onClick={() => { onSelectAlbum(album); setQuery(''); setFocused(false) }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                  >
                    <span
                      className="w-8 h-8 rounded flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${album.coverColors[0]}, ${album.coverColors[1]})` }}
                    />
                    <span>
                      <p className="text-sm text-white font-medium leading-tight">{album.title}</p>
                      <p className="text-xs text-rap-muted">{album.artist} · {album.year}</p>
                    </span>
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Mini player — absolute right */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2">
        <MiniPlayer />
      </div>
    </header>
  )
}
