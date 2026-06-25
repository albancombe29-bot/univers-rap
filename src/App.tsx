import { useState, useMemo, useCallback } from 'react'
import { PlayerProvider } from './context/PlayerContext'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { Timeline } from './components/timeline/Timeline'
import { DiscView } from './components/player/DiscView'
import albumsData from './data/albums.json'
import type { Album } from './types'

const albums = albumsData as Album[]

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [discAlbum, setDiscAlbum] = useState<Album | null>(null)
  const [recentAlbums, setRecentAlbums] = useState<Album[]>([])

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return albums.filter(
      a =>
        a.title.toLowerCase().includes(q) ||
        a.artist.toLowerCase().includes(q) ||
        a.year.toString().includes(q) ||
        a.tags.some(t => t.includes(q))
    )
  }, [searchQuery])

  const handleSelectAlbum = useCallback((album: Album) => {
    setDiscAlbum(album)
    setRecentAlbums(prev => {
      const filtered = prev.filter(a => a.id !== album.id)
      return [album, ...filtered].slice(0, 6)
    })
  }, [])

  const handleOpenDisc = useCallback((album: Album) => {
    setDiscAlbum(album)
    setRecentAlbums(prev => {
      const filtered = prev.filter(a => a.id !== album.id)
      return [album, ...filtered].slice(0, 6)
    })
  }, [])

  // Related albums for the disc view — always 6 closest by year
  const relatedAlbums = useMemo(() => {
    if (!discAlbum) return []
    return albums
      .filter(a => a.id !== discAlbum.id)
      .sort((a, b) => Math.abs(a.year - discAlbum.year) - Math.abs(b.year - discAlbum.year))
      .slice(0, 6)
  }, [discAlbum])

  return (
    <div className="flex flex-col h-screen bg-rap-bg overflow-hidden">
      {/* Header */}
      <Header
        onSearch={setSearchQuery}
        searchResults={searchResults}
        onSelectAlbum={handleSelectAlbum}
      />

      {/* Body */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(o => !o)}
          recentAlbums={recentAlbums}
          onSelectAlbum={handleSelectAlbum}
        />

        {/* Main content: timeline */}
        <main className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${sidebarOpen ? 'pl-52' : 'pl-8'}`}>
          <Timeline albums={albums} onOpenDisc={handleOpenDisc} />
        </main>
      </div>

      {/* Full-screen disc player */}
      {discAlbum && (
        <DiscView
          isOpen={!!discAlbum}
          onClose={() => setDiscAlbum(null)}
          album={discAlbum}
          relatedAlbums={relatedAlbums}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <PlayerProvider>
      <AppContent />
    </PlayerProvider>
  )
}
