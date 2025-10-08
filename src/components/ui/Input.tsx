import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input: React.FC<InputProps> = ({ 
  label, 
  className = '',
  style,
  ...props 
}) => {
  return (
    <div className="input-container">
      {label && <label className="input-label">{label}</label>}
      <input
        className={`todo-input ${className}`}
        style={{ 
          color: '#212529', 
          backgroundColor: 'white',
          ...style 
        }}
        {...props}
      />
    </div>
  );
};

export default Input;