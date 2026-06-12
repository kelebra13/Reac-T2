import { useState } from "react";

function Buscador({onBuscar}){
    const [texto,setTexto]=useState("");

    return (
       <div
       style={{padding:"8px",borderRadius:"25px",marginBottom:"15px"}}
       >
    <h3>Componente Hijo (buscador)</h3>
    <input
    type="text"
    placeholder="Escribir aqui"
    value={texto}
    onChange={(e)=>setTexto(e.target.value)}
    style={{padding: "8px"}}/>

    <button 
    onClick={()=>onBuscar(texto)}
    style={{padding:"8px"}}>Buscar en el padre</button>
       </div>

    );
}
export default Buscador;