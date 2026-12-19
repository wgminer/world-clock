import { useState, useEffect } from 'react'
import { Plus, RotateCcw, Share2, HelpCircle } from 'lucide-react'
import ClockCard from './ClockCard'
import { getClock, getDateAtTime, getUserTimeZone, parseTime } from '../utils/time'
import './ClockGrid.css'
import './Sidebar.css'

const INVALID_TIME = '--:-- --'

// Grid columns and rows based on number of clocks
function getGridLayout(count) {
  if (count === 2) return { cols: 2, rows: 1 }
  const cols = Math.max(1, Math.ceil(Math.sqrt(count)))
  return { cols, rows: Math.max(1, Math.ceil(count / cols)) }
}

function ClockGrid({ timeZones, onAddClick, onDelete, onShareClick, onAboutClick }) {
  const [now, setNow] = useState(() => new Date())
  const [customDate, setCustomDate] = useState(null) // Time the user picked, or null for live
  const [isInvalid, setIsInvalid] = useState(false) // The time being typed cannot be read yet

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const date = customDate || now
  const userTz = getUserTimeZone()
  const { cols, rows } = getGridLayout(timeZones.length)

  // West to east, which is also earliest to latest
  const clocks = timeZones
    .map(timeZone => ({ timeZone, ...getClock(timeZone, date) }))
    .sort((a, b) => (a.utcOffset ?? 0) - (b.utcOffset ?? 0))

  const reset = () => {
    setCustomDate(null)
    setIsInvalid(false)
  }

  const handleTimeChange = (timeZone, text) => {
    const time = parseTime(text)
    setIsInvalid(!time)
    if (time) setCustomDate(getDateAtTime(time, timeZone))
  }

  return (
    <div className="clock-grid-wrapper">
      <div className="clock-grid" style={{ '--grid-cols': cols, '--grid-rows': rows }}>
        {clocks.map(({ timeZone, time, hour, dayOffset }) => (
          <ClockCard
            key={timeZone}
            timeZone={timeZone}
            time={isInvalid || !time ? INVALID_TIME : time}
            dayOffset={dayOffset}
            hour={hour}
            isUserTimeZone={timeZone === userTz}
            onDelete={timeZone === userTz ? null : () => onDelete(timeZone)}
            onTimeChange={(text) => handleTimeChange(timeZone, text)}
            onReset={reset}
          />
        ))}
      </div>
      <div className="sidebar">
        <button className="add-clock-button" onClick={onAddClick} title="Add clock" aria-label="Add clock">
          <Plus size={24} />
        </button>
        <button className="share-button" onClick={onShareClick} title="Share" aria-label="Share">
          <Share2 size={20} />
        </button>
        <button className="about-button" onClick={onAboutClick} title="About" aria-label="About">
          <HelpCircle size={20} />
        </button>
        {(customDate || isInvalid) && (
          <button
            className="reset-time-button"
            onClick={reset}
            title="Reset to current time"
            aria-label="Reset to current time"
          >
            <RotateCcw size={20} />
          </button>
        )}
      </div>
    </div>
  )
}

export default ClockGrid
