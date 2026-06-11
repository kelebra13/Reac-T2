import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

// Importación de los nuevos componentes modulares
import Header from './components/Header.jsx';
import TodoList from './components/TodoList.jsx';
import BotonAlternar from './components/BotonAlternar.jsx';
import Events from './components/Events.jsx';

function App() {
  const [count, setCount] = useState(0);

  // Array de datos inicial con al menos 5 elementos para la lista dinámica
  const tareasIniciales = [
    { id: 1, texto: 'Configurar la arquitectura del POS en .NET', completada: true },
    { id: 2, texto: 'Validar JSON de pruebas de certificación de la DGII', completada: true },
    { id: 3, texto: 'Ajustar cortes de frecuencia en el crossover Stetsom', completada: false },
    { id: 4, texto: 'Revisar consumo de API', completada: true },
    { id: 5, texto: 'Monitorear rendimiento del contenedor en Proxmox', completada: false }
  ];

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        {/* 1. Componente funcional usando Props */}
        <Header titulo="Panel de Control" usuario="Yirmy Herrera" />

        {/* 2. Componente funcional que recibe el Array y genera la lista dinámica */}
        <TodoList listadoInicial={tareasIniciales} />

        {/* 3. Componente funcional interactivo */}
        <BotonAlternar />

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <Events />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;