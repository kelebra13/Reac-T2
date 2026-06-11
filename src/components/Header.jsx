import './Header.css';

export default function Header({ titulo, usuario }) {
  return (
    <header className="custom-header">
      <h1 className="header-title">{titulo}</h1>
      <p className="header-welcome">Bienvenido de vuelta, <span className="highlight">{usuario}</span></p>
    </header>
  );
}