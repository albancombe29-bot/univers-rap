// Derives a CSS gradient from two hex colors
export function albumGradient(colors: [string, string]): string {
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
}

// Returns a lighter accent color based on the gradient start
export function albumAccent(colors: [string, string]): string {
  const hex = colors[1].replace('#', '')
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  // Lighten by mixing with white
  const lr = Math.round(r + (255 - r) * 0.5)
  const lg = Math.round(g + (255 - g) * 0.5)
  const lb = Math.round(b + (255 - b) * 0.5)
  return `rgb(${lr}, ${lg}, ${lb})`
}
