import { useRef, useCallback, useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { Album } from '../../types'
import { generateBarsForYear } from '../../utils/waveform'
import { AlbumRow } from './AlbumRow'

interface Props {
  albums: Album[]
  onOpenDisc: (album: Album) => void
}

// Years displayed in the timeline
const START_YEAR = 1985
const END_YEAR   = 2024
const BARS_PER_YEAR = 16
const BAR_WIDTH  = 3   // px
const BAR_GAP    = 3   // px
const YEAR_SECTION_WIDTH = BARS_PER_YEAR * (BAR_WIDTH + BAR_GAP) // px per year
const DECADE_YEARS = [1985, 1990, 1995, 2000, 2005, 2010, 2015, 2019, 2020, 2022, 2024]

// Milestone years — larger label
const MILESTONE_YEARS = new Set([1985, 1990, 2000, 2010, 2020])

interface YearBarGroupProps {
  year: number
  isSelected: boolean
  hasAlbums: boolean
  onSelect: () => void
}

function YearBarGroup({ year, isSelected, hasAlbums, onSelect }: YearBarGroupProps) {
  const bars = useMemo(() => generateBarsForYear(year, BARS_PER_YEAR), [year])
  const showLabel = DECADE_YEARS.includes(year)
  const isMilestone = MILESTONE_YEARS.has(year)

  return (
    <div
      className="relative flex items-end h-full group cursor-pointer flex-shrink-0"
      style={{ width: YEAR_SECTION_WIDTH }}
      onClick={onSelect}
    >
      {/* Year label */}
      {showLabel && (
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`absolute left-0 select-none pointer-events-none font-black text-white leading-none z-10 ${
            isMilestone ? 'top-6 text-5xl sm:text-7xl' : 'top-10 text-3xl sm:text-5xl'
          }`}
        >
          {year}
        </motion.span>
      )}

      {/* Bars */}
      <div className="flex items-end gap-[3px] h-full w-full pt-32">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="rounded-t-sm flex-shrink-0 transition-colors duration-150"
            style={{
              width: BAR_WIDTH,
              height: `${height * 100}%`,
              background: isSelected
                ? `rgba(74, 143, 232, ${0.6 + height * 0.4})`
                : hasAlbums
                  ? `rgba(220, 220, 220, ${0.4 + height * 0.6})`
                  : `rgba(180, 180, 180, ${0.2 + height * 0.4})`,
            }}
            whileHover={{ scaleY: 1.08, originY: 1 }}
          />
        ))}
      </div>

      {/* Album dot indicator */}
      {hasAlbums && (
        <motion.div
          animate={{ scale: isSelected ? [1, 1.3, 1] : 1 }}
          transition={{ duration: 0.4 }}
          className={`absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
            isSelected ? 'bg-rap-accent' : 'bg-white/40'
          }`}
        />
      )}
    </div>
  )
}

export function Timeline({ albums, onOpenDisc }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null)
  const isDragging = useRef(false)
  const dragStart = useRef({ x: 0, scrollLeft: 0 })

  const years = useMemo(
    () => Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i),
    []
  )

  const albumsByYear = useMemo(() => {
    const map: Record<number, Album[]> = {}
    albums.forEach(a => {
      if (!map[a.year]) map[a.year] = []
      map[a.year].push(a)
    })
    return map
  }, [albums])

  const yearsWithAlbums = useMemo(() => new Set(albums.map(a => a.year)), [albums])

  // Drag-to-scroll
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = scrollRef.current
    if (!el) return
    isDragging.current = false
    dragStart.current = { x: e.clientX, scrollLeft: el.scrollLeft }
    const onMouseMove = (e2: MouseEvent) => {
      const dx = e2.clientX - dragStart.current.x
      if (Math.abs(dx) > 5) isDragging.current = true
      el.scrollLeft = dragStart.current.scrollLeft - dx
    }
    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }, [])

  const handleYearClick = useCallback((year: number) => {
    if (isDragging.current) return
    setSelectedYear(prev => prev === year ? null : year)
    setSelectedAlbum(null)
  }, [])

  // Scroll selected year into view
  useEffect(() => {
    if (selectedYear === null || !scrollRef.current) return
    const offset = (selectedYear - START_YEAR) * YEAR_SECTION_WIDTH - 100
    scrollRef.current.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' })
  }, [selectedYear])

  const selectedYearAlbums = selectedYear !== null ? (albumsByYear[selectedYear] ?? []) : []

  return (
    <div className="flex flex-col flex-1 min-h-0 select-none">
      {/* Waveform area */}
      <div className="relative flex-1 overflow-hidden timeline-fade-right timeline-fade-left">
        <div
          ref={scrollRef}
          className="timeline-scroll h-full flex"
          onMouseDown={onMouseDown}
        >
          {/* Left padding */}
          <div className="flex-shrink-0 w-12 sm:w-16" />

          {years.map(year => (
            <YearBarGroup
              key={year}
              year={year}
              isSelected={selectedYear === year}
              hasAlbums={yearsWithAlbums.has(year)}
              onSelect={() => handleYearClick(year)}
            />
          ))}

          {/* Right padding */}
          <div className="flex-shrink-0 w-32 sm:w-48" />
        </div>
      </div>

      {/* Expanded album row */}
      <AlbumRow
        year={selectedYear}
        albums={selectedYearAlbums}
        selectedAlbum={selectedAlbum}
        onSelectAlbum={setSelectedAlbum}
        onOpenDisc={onOpenDisc}
      />
    </div>
  )
}
