import React from 'react';
import '../../style.css';
import Modal from './Modal'; // We'll reuse our base Modal component

function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="confirm-modal">
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="confirm-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-confirm-delete" onClick={onConfirm}>Confirm Delete</button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmModal;