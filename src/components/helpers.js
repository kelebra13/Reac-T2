
export function calculateWinner(squares) {
  // Matriz con las 8 combinaciones posibles para ganar en un tablero de 3x3
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontales
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Verticales
    [0, 4, 8], [2, 4, 6]             // Diagonales
  ];
//a = b = c
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    // Si la primera casilla tiene valor y es igual a la segunda y a la tercera...
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Retorna 'X' o 'O'
    }
  }
  return null; // No hay ganador aún
}