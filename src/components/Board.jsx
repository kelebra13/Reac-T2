import React, { useState } from 'react';
import { Square } from './Square';
import { calculateWinner } from './helpers';

export function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handleClick(index) {
    if (squares[index] || calculateWinner(squares)) return;

    const nextSquares = [...squares]; //Necestio aprender mas sobre inmutabilidad.
    nextSquares[index] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square !== null);
  
  let status = winner 
    ? `Ganador: ${winner}` 
    : isDraw 
      ? "¡Empate!" 
      : `Próximo jugador: ${xIsNext ? 'X' : 'O'}`;

  function resetGame() {
    setSquares(Array(9).fill(null));
    xIsNext(true);
  }

  // ESTILOS EN LÍNEA NATIVOS PARA EL TABLERO 3X3
  const boardContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 80px)', // Fuerza 3 columnas fijas de 80px
    gap: '8px',                             // Espacio entre casillas
    padding: '12px',
    backgroundColor: '#16161f',
    borderRadius: '12px',
    border: '1px solid #2a2a3a',
    width: 'fit-content',                   // Evita que se estire a lo ancho
    margin: '0 auto'                        // Lo centra horizontalmente
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' }}>
      <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '16px', color: '#6c5ce7' }}>
        Tic-Tac-Toe
      </h2>

      <div style={{
        marginBottom: '20px',
        padding: '8px 16px',
        borderRadius: '20px',
        backgroundColor: winner ? 'rgba(0, 184, 148, 0.15)' : '#1a1a23',
        color: winner ? '#00b894' : '#e8e8ed',
        border: winner ? '1px solid #00b894' : '1px solid #2a2a3a',
        fontWeight: '500'
      }}>
        {status}
      </div>

      {/* AQUÍ SE APLICA LA MATRIZ GRID 3X3 */}
      <div style={boardContainerStyle}>
        {squares.map((value, index) => (
          <Square 
            key={index} 
            value={value} 
            onSquareClick={() => handleClick(index)} 
          />
        ))}
      </div>

      <button 
        onClick={resetGame}
        style={{
          marginTop: '24px',
          padding: '10px 20px',
          backgroundColor: '#6c5ce7',
          color: '#fff',
          fontWeight: '600',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        Reiniciar Juego
      </button>
    </div>
  );
}