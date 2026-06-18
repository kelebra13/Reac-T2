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

// Tema 4
import Perfil from './components/Perfil.jsx';
import Buscador from './components/Buscador.jsx'
import SelectorColor from './components/SelectorColor.jsx';
import Caja from './components/Caja.jsx';

  //Yo practicando
  import Contador from './components/Contador.jsx';

  //Tic tac toc
  import { Board } from './components/Board.jsx';


  //Mi propia practica
  import Formulario from './components/Formulario.jsx';  
  import ListaEquipos from './components/ListaEquipos.jsx';
function App() {
  const [count, setCount] = useState(0);


  // 1. Array de datos inicial para la lista dinámica
  const tareasIniciales = [
    { id: 1, texto: 'Configurar la arquitectura del POS en .NET', completada: true },
    { id: 2, texto: 'Validar JSON de pruebas de certificación de la DGII', completada: true },
    { id: 3, texto: 'Ajustar cortes de frecuencia en el crossover Stetsom', completada: false },
    { id: 4, texto: 'Revisar consumo de API', completada: true },
    { id: 5, texto: 'Monitorear rendimiento del contenedor en Proxmox', completada: false }
  ];

  //  Definicion del objeto de datos del usuario
  const datosUsuario = {
    nombre: "Yirmy Herrera",
    rol: "Desarrollador",
    activo: true
  };

  //Funcion del buscador, guarda lo que el hijo encuentr
  const [resultado,setResultado]=useState("Nada buscado");

  //Funcion que ejecuta el hijo
  const recibirBusqueda=(termino)=>{
    setResultado(termino);
  }

  //Funcion el padre guarda el estado que comparten los hijos
  const [color,setColor]=useState("#333333")
const [equipos, setEquipos] = useState([
  { id: 1, nombre: 'Aire AC 12k BTU', watts: 1200, horas: 8 },
  { id: 2, nombre: 'Nevera Inverter', watts: 350, horas: 24 }
]);

  //
  return (
   
    <>
      {/* 1. Componente funcional usando Props */}
        <Header titulo="Panel de Control" usuario={datosUsuario.nombre} />
 <Contador/>
      <section id="center">
        <div className="hero">          
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div className="practica-juego" style={{ marginBottom: '40px' }}>
          <Board />
        </div>
        
        <Formulario/>
        <hr style={{ border: '1px solid #2a2a3a', margin: '40px 0' }} />
        <ListaEquipos listado={equipos} />
        <hr style={{ border: '1px solid #2a2a3a', margin: '40px 0' }} />


        
      
          <h1>Practica 4 Perfil</h1>
        {/* Renderizar el componente Perfil dentro del flujo visual */}
        <Perfil        
          nombre={datosUsuario.nombre}
          rol={datosUsuario.rol}
          activo={datosUsuario.activo}
        />

        <div>
          <h1>Practica 4 Buscador</h1>
          <p><strong>Estado en el padre:</strong>{resultado}</p>
          <hr />
          {
            //Paso la funcion al hijo
            <Buscador onBuscar={recibirBusqueda}/>
          }
        </div>

        <div>
        <h1>Practica 4 Selector color y caja</h1>
            <hr></hr>
          {/* Hermano 1 recibe la funcion a modificar */}
          <SelectorColor onCambiarColor={setColor}/>
 {/* Hermano 2 recibe el valor */}
          <Caja colorActual={color}/>

        </div>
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