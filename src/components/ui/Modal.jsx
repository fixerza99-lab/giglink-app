import React, { useEffect, useState } from 'react';
import '../../style.css';

function Modal({ isOpen, onClose, children }) {
  const [isVisible, setIsVisible] = useState(false);

  // This effect makes the fade-in/out work
  useEffect(() => {
    if (isOpen) {
      // Use a tiny timeout to allow the component to mount before adding the 'open' class
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isVisible ? 'open' : ''}`} onClick={onClose}>
      <div className={`modal-content ${isVisible ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}

export default Modal;