import { useState } from "react";
import './BotonAlternar.css';

export default function BotonAlternar() {
  const [activo, setActivo] = useState(false);

  const manejarClick = () => {
    setActivo(!activo); 
  };

  return (
    <div className="toggle-wrapper">
      <button 
        onClick={manejarClick} 
        className={`btn-toggle ${activo ? 'active' : 'inactive'}`}
      >
        {activo ? "Sesión Activa" : "Iniciar Sesión"}
      </button>
    </div>
  );
}