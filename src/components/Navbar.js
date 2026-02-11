import React from 'react';

export default function Navbar({ children, className = '' }) {
  return (
    <nav className={`navbar ${className}`}>
      <div className="navbar-brand">UI Generator</div>
      <div className="navbar-nav">
        {children}
      </div>
    </nav>
  );
}
