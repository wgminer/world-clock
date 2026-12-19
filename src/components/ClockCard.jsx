import { useState, useRef, useEffect } from 'react'
import { MapPin, X } from 'lucide-react'
import './ClockCard.css'
import { getTimezoneDisplayName } from '../utils/timeZoneNames'
import { getColorsForHour } from '../utils/timeColors'
import { parseTime } from '../utils/time'

const DAY_LABELS = { '-1': 'Yesterday', 1: 'Tomorrow' }

function getDayLabel(dayOffset) {
  if (!dayOffset) return null
  return DAY_LABELS[dayOffset] || `${dayOffset > 0 ? '+' : ''}${dayOffset} days`
}

function ClockCard({ timeZone, time, dayOffset, hour, isUserTimeZone, onDelete, onTimeChange, onReset }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(time)
  const inputRef = useRef(null)
  const timeButtonRef = useRef(null)
  const returnFocusRef = useRef(false)
  const displayName = getTimezoneDisplayName(timeZone)
  const dayLabel = getDayLabel(dayOffset)
  const { backgroundColor, color, fontWeight } = getColorsForHour(hour)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    } else if (returnFocusRef.current) {
      // Keyboard users land back on the time they just edited
      returnFocusRef.current = false
      timeButtonRef.current?.focus()
    }
  }, [isEditing])

  const handleTimeClick = () => {
    setEditValue(time)
    setIsEditing(true)
  }

  const handleInputChange = (e) => {
    const newValue = e.target.value.toUpperCase()
    setEditValue(newValue)
    // Update other clocks in real-time as user types
    onTimeChange(newValue)
  }

  const handleInputBlur = () => {
    setIsEditing(false)
    if (!parseTime(editValue)) onReset()
  }

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      returnFocusRef.current = true
      inputRef.current?.blur()
    } else if (e.key === 'Escape') {
      returnFocusRef.current = true
      setIsEditing(false)
      onReset()
    }
  }

  return (
    <div className="clock-card" style={{ backgroundColor, color }}>
      {isUserTimeZone && (
        <div className="you-are-here-indicator">
          <span className="you-are-here-label">YOU ARE HERE</span>
          <MapPin className="you-are-here-icon" size={20} role="img" aria-label="You are here" />
        </div>
      )}
      <div className="clock-card-content">
        <div className="time-display-wrapper">
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              className="time-input-inline"
              value={editValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              onKeyDown={handleInputKeyDown}
              aria-label={`Time in ${displayName}`}
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              style={{ color, fontWeight }}
            />
          ) : (
            <button
              ref={timeButtonRef}
              type="button"
              className="time-display"
              onClick={handleTimeClick}
              aria-label={`${time} in ${displayName}, edit time`}
              style={{ fontWeight }}
            >
              {time}
            </button>
          )}
        </div>
        <div className="location-display">
          {displayName}
          {dayLabel && <span className="day-label">, {dayLabel}</span>}
        </div>
      </div>
      {onDelete && (
        <button className="delete-button" onClick={onDelete} aria-label={`Remove ${displayName}`}>
          <span className="delete-label">REMOVE</span>
          <X className="delete-icon" size={20} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default ClockCard
