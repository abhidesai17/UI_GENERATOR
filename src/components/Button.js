import React from 'react';

export default function Button({ children, onClick, disabled = false, variant = 'primary' }) {
  // Removed inline styles in favor of CSS classes


  return (
    <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
