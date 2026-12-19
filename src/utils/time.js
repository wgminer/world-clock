import { getActualTimezone } from './timeZoneMapping.js'

const MINUTE = 60 * 1000
const DAY = 24 * 60 * MINUTE

export function getUserTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

// Wall-clock date and time in a zone, expressed as a UTC timestamp so it can be compared
function getWallTime(timeZone, date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: getActualTimezone(timeZone),
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23'
  }).formatToParts(date)
  const get = (type) => Number(parts.find(part => part.type === type).value)
  return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'))
}

function getUTCOffset(timeZone, date) {
  const wholeMinute = Math.floor(date.getTime() / MINUTE) * MINUTE
  return getWallTime(timeZone, date) - wholeMinute
}

// Everything a clock card needs, or null if the zone is not recognized
export function getClock(timeZone, date) {
  try {
    const wallTime = getWallTime(timeZone, date)
    const userToday = getWallTime(getUserTimeZone(), new Date())
    return {
      time: new Intl.DateTimeFormat('en-US', {
        timeZone: getActualTimezone(timeZone),
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(date),
      hour: new Date(wallTime).getUTCHours(),
      // Days from the user's current date: -1 is yesterday, 1 is tomorrow
      dayOffset: Math.floor(wallTime / DAY) - Math.floor(userToday / DAY),
      utcOffset: getUTCOffset(timeZone, date)
    }
  } catch {
    return null
  }
}

// Accepts "3:45 PM", "3:45p", "3 PM" and "15:45". Returns null if invalid.
export function parseTime(text) {
  const match = text.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(?:([AP])M?)?$/i)
  if (!match) return null

  const [, hourText, minuteText, meridiem] = match
  if (!minuteText && !meridiem) return null

  let hours = Number(hourText)
  const minutes = Number(minuteText || 0)
  if (minutes > 59) return null

  if (meridiem) {
    if (hours < 1 || hours > 12) return null
    hours = (hours % 12) + (meridiem.toUpperCase() === 'P' ? 12 : 0)
  } else if (hours > 23) {
    return null
  }
  return { hours, minutes }
}

// The moment when a zone's clocks read the given time, on that zone's current date
export function getDateAtTime({ hours, minutes }, timeZone) {
  const today = Math.floor(getWallTime(timeZone, new Date()) / DAY) * DAY
  const wallTime = today + (hours * 60 + minutes) * MINUTE
  const guess = new Date(wallTime - getUTCOffset(timeZone, new Date()))
  // Use the offset at the target time, in case daylight saving changes that day
  return new Date(wallTime - getUTCOffset(timeZone, guess))
}
