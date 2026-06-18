// Formulario.jsx
import React from 'react';

export default function Formulario() {
  return (
    // Usamos una tarjeta contenedora básica para agrupar el formulario
    <div style={{ backgroundColor: '#16161f', padding: '20px', borderRadius: '12px', border: '1px solid #2a2a3a', marginBottom: '20px' }}>
      <h3 style={{ color: '#6c5ce7', marginTop: '0' }}>Añadir Electrodoméstico</h3>
      
      <form>
        {/* Campo 1: Nombre del equipo */}
        <div style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '6px', fontSize: '14px', color: '#a29bfe' }}>Nombre del Equipo:</label>
          <input 
            type="text" 
            placeholder="Ej. Aire Acondicionado, Nevera..." 
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a3a', backgroundColor: '#1a1a23', color: '#fff' }}
          />
        </div>

        {/* Campo 2: Potencia en Watts */}
        <div style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '6px', fontSize: '14px', color: '#a29bfe' }}>Consumo (Watts):</label>
          <input 
            type="number" 
            placeholder="Ej. 1200" 
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a3a', backgroundColor: '#1a1a23', color: '#fff' }}
          />
        </div>

        {/* Campo 3: Horas de uso */}
        <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '6px', fontSize: '14px', color: '#a29bfe' }}>Horas de uso al día:</label>
          <input 
            type="number" 
            placeholder="Ej. 8" 
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a3a', backgroundColor: '#1a1a23', color: '#fff' }}
          />
        </div>

        {/* Botón para enviar */}
        <button 
          type="submit"
          style={{ width: '100%', padding: '10px', backgroundColor: '#6c5ce7', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Agregar al Inventario
        </button>
        
      </form>
    </div>
  );
}