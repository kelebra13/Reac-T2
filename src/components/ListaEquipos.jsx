import React from 'react';

export default function ListaEquipos({ listado }) {
  // Estilos en línea para que la tabla se vea limpia y moderna
  const tableHeaderStyle = {
    padding: '12px 16px',
    backgroundColor: '#1a1a23',
    color: '#a29bfe',
    textAlign: 'left',
    borderBottom: '2px solid #2a2a3a',
    fontSize: '14px'
  };

  const tableCellStyle = {
    padding: '12px 16px',
    borderBottom: '1px solid #2a2a3a',
    color: '#e8e8ed',
    fontSize: '14px'
  };

  return (
    <div style={{ width: '100%', overflowX: 'auto', backgroundColor: '#16161f', padding: '20px', borderRadius: '12px', border: '1px solid #2a2a3a' }}>
      <h3 style={{ color: '#6c5ce7', marginTop: '0', marginBottom: '16px' }}>Equipos Registrados</h3>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={tableHeaderStyle}>Equipo</th>
            <th style={tableHeaderStyle}>Potencia</th>
            <th style={tableHeaderStyle}>Uso Diario</th>
            <th style={tableHeaderStyle}>Consumo Estimado</th>
          </tr>
        </thead>
       <tbody>
          {/* 2. MAPEADO DINÁMICO DEL ARRAY */}
          {listado.map((item) => (
            <tr key={item.id}>
              <td style={tableCellStyle}>{item.nombre}</td>
              <td style={tableCellStyle}>{item.watts} W</td>
              <td style={tableCellStyle}>{item.horas} horas</td>
              <td style={tableCellStyle}>
                {/* Consumo = Watts * Horas */}
                <strong style={{ color: '#00b894' }}>
                  {(item.watts * item.horas).toLocaleString()} Wh
                </strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}