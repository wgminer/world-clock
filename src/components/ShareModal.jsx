import { useState } from 'react'
import { Copy, Mail, Check } from 'lucide-react'
import Modal from './Modal'
import './ShareModal.css'

function ShareModal({ onClose, shareUrl }) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleEmailShare = () => {
    const subject = encodeURIComponent('World Clock')
    const body = encodeURIComponent(`Check out this world clock: ${shareUrl}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <Modal title="Share World Clock" onClose={onClose}>
      <div className="modal-body share-modal-content">
        <div className="share-url-container">
          <label htmlFor="share-url-input" className="sr-only">Share URL</label>
          <input
            id="share-url-input"
            type="text"
            className="share-url-input"
            value={shareUrl}
            readOnly
            aria-label="Share URL"
          />
        </div>
        <div className="share-actions">
          <button 
            className="share-action-button" 
            onClick={handleCopyLink}
            aria-label={copied ? "Link copied to clipboard" : "Copy link to clipboard"}
          >
            {copied ? (
              <>
                <Check size={20} aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={20} aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>
          <button 
            className="share-action-button" 
            onClick={handleEmailShare}
            aria-label="Share via email"
          >
            <Mail size={20} aria-hidden="true" />
            <span>Email</span>
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ShareModal
