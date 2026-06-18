import React from 'react';

// Recibe "value" (X, O o null) y la función "onSquareClick" desde el padre
export function Square({ value, onSquareClick }) {
  
  const squareStyle = {
    width: '80px',
    height: '80px',
    backgroundColor: '#1a1a23',
    border: '1px solid #2a2a3a',
    borderRadius: '8px',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  };
  
 return (
    <button 
      style={squareStyle}
      onClick={onSquareClick}
      onMouseEnter={(e) => e.target.style.backgroundColor = '#22222e'}
      onMouseLeave={(e) => e.target.style.backgroundColor = '#1a1a23'}
    >
      {value}
    </button>
  );
}