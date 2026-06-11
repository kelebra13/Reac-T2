export default function Events() {
  return (
    <div style={{ padding: '20px', border: '1px dashed #646cff', marginTop: '20px' }}>
      <h3>Pruebas de Eventos Comunes</h3>

      {/* 1. Evento OnClick */}
      <div style={{ margin: '10px 0' }}>
        <button onClick={() => console.log("Login clicked!")}>
          Login (Console)
        </button>
      </div>

      {/* 2. Evento OnChange */}
      <div style={{ margin: '10px 0' }}>
        <input 
          type="text" 
          onChange={(e) => console.log("Escribiendo:", e.target.value)} 
          placeholder="Escribe algo aquí..." 
        />
      </div>

      {/* 3. Evento OnMouseEnter */}
      <div 
        onMouseEnter={() => console.log("Mouse entered!")}
        style={{ 
          padding: '10px', 
          background: '#1a1a1a', 
          color: '#fff', 
          cursor: 'pointer',
          textAlign: 'center',
          borderRadius: '4px'
        }}
      >
        Pasa el mouse por encima de mí
      </div>
    </div>
  );
}