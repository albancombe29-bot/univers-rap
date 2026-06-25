export interface Track {
  id: string
  title: string
  duration: number // seconds
  audioUrl: string
}

export interface Album {
  id: string
  title: string
  artist: string
  year: number
  coverColors: [string, string] // gradient start, end
  description: string
  context: string // short context for hover card
  tracks: Track[]
  tags: string[]
  genre: string
}

export interface PlayerState {
  currentAlbum: Album | null
  currentTrack: Track | null
  isPlaying: boolean
  progress: number // 0–1
  volume: number // 0–1
}
