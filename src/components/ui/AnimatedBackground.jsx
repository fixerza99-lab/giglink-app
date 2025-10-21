import React from 'react';
import '../../style.css';

function AnimatedBackground({ children }) {
  return (
    <div className="background-container">
      <div className="floating-icons">
        {/* Increased from 15 to 25 icons */}
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
        <span>♪</span>
        <span>♩</span>
        <span>♫</span>
      </div>
      {children}
    </div>
  );
}

export default AnimatedBackground;