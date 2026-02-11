import React from 'react';

export default function Input({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  className = ''
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`input ${className}`}
    />
  );
}
