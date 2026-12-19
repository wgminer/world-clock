import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import './Modal.css'

const FOCUSABLE = 'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

// Dialog shell: closes on Escape or an outside click, keeps Tab inside, and
// restores focus when closed. Pass initialFocusRef to focus something other than Close.
function Modal({ title, className = '', initialFocusRef, onClose, children }) {
  const titleId = useId()
  const contentRef = useRef(null)
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const initialFocus = initialFocusRef?.current || closeButtonRef.current
    initialFocus?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab') return

      const focusable = contentRef.current.querySelectorAll(FOCUSABLE)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const isOutside = !contentRef.current.contains(document.activeElement)

      if (e.shiftKey && (isOutside || document.activeElement === first)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (isOutside || document.activeElement === last)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [])

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className={`modal-content ${className}`}
        onClick={(e) => e.stopPropagation()}
        ref={contentRef}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close" ref={closeButtonRef}>
          <X size={24} aria-hidden="true" />
        </button>
        <div className="modal-header">
          <h2 className="modal-title" id={titleId}>{title}</h2>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
