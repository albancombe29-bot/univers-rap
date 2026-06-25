// Generates deterministic bar heights for a given year (seeded PRNG)
function seededRand(seed: number) {
  let s = seed
  return () => {
    s = Math.imul(48271, s) | 0
    return (s >>> 0) / 4294967296
  }
}

export function generateBarsForYear(year: number, count = 18): number[] {
  const rand = seededRand(year * 31337)
  return Array.from({ length: count }, (_, i) => {
    const base = rand()
    // Sinusoidal rhythm variation to feel more "musical"
    const wave = Math.sin((i / count) * Math.PI * 3) * 0.25
    return Math.max(0.12, Math.min(0.96, base * 0.7 + 0.15 + wave))
  })
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
