import React from 'react';

export default function Sidebar({ isOpen = true, children, width = 250, className = '' }) {
  if (!isOpen) return null;

  return (
    <div className={`sidebar ${className}`} style={{ width: `${width}px` }}>
      {children}
    </div>
  );
}
