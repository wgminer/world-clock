// Background color for each hour of the day
const HOUR_COLORS = [
  '#1a237e', // 0 - Midnight (dark blue)
  '#1a237e', // 1 - Early night
  '#1a237e', // 2 - Deep night
  '#1a237e', // 3 - Late night
  '#283593', // 4 - Pre-dawn
  '#3949ab', // 5 - Dawn
  '#5c6bc0', // 6 - Early morning
  '#7986cb', // 7 - Morning
  '#9fa8da', // 8 - Late morning
  '#c5cae9', // 9 - Mid-morning
  '#e8eaf6', // 10 - Late morning
  '#fff9c4', // 11 - Pre-noon
  '#ffeb3b', // 12 - Noon (yellow)
  '#fff176', // 13 - Early afternoon
  '#ffd54f', // 14 - Afternoon
  '#ffc107', // 15 - Mid-afternoon
  '#ffb300', // 16 - Late afternoon
  '#ff9800', // 17 - Early evening (orange)
  '#ff6f00', // 18 - Evening
  '#ff5722', // 19 - Late evening (red-orange)
  '#e64a19', // 20 - Dusk
  '#bf360c', // 21 - Night
  '#8d1f0f', // 22 - Deep night
  '#1a237e', // 23 - Midnight (dark blue)
]

export function getColorsForHour(hour = 0) {
  const backgroundColor = HOUR_COLORS[hour]
  const [r, g, b] = [1, 3, 5].map(i => parseInt(backgroundColor.slice(i, i + 2), 16))
  const isLight = (r * 299 + g * 587 + b * 114) / 1000 > 128
  return {
    backgroundColor,
    color: isLight ? '#000000' : '#ffffff',
    // Light text looks heavier, so it gets a thinner weight
    fontWeight: isLight ? 300 : 200
  }
}
