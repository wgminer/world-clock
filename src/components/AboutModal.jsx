import Modal from './Modal'
import './AboutModal.css'

function AboutModal({ onClose }) {
  return (
    <Modal title="About" onClose={onClose}>
      <div className="modal-body about-modal-content">
        <p>World Clock is a simple, elegant way to view the time across multiple time zones.</p>
        <p>Click any clock's time to type a new one, and the others follow along.</p>
        <p>Add cities using the + button. They're saved on this device, and you can share the set with anyone.</p>
      </div>
    </Modal>
  )
}

export default AboutModal
