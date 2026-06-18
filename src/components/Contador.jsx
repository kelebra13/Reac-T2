import {useState} from 'react';

function Contador() { 
    const [cuenta,setCuenta]=useState(0);

   const sumar=()=>   
    setCuenta(cuenta+1);   
   
   
  
    const restar=()=> 
    {
        if(cuenta>0)
setCuenta(cuenta-1);    
        else alert("No se puede restar, el contador ya está en cero");
            
    }
        
    const reset=()=>setCuenta(0);
    return(
        <div style={{
            display:"flex",
            flexDirection:"row",
            justifyContent:"center",
            alignItems:"center",
            minHeight:"15vh",
            borderRadius:"15px",
            width:"100%",
            backgroundColor:"#f0f0f0",  
            gap:"10px"}}>
    <h2>Contador: {cuenta}</h2>
    <button onClick={sumar}>+</button>
<button onClick={restar}>-</button>
<button onClick={reset}>Reset</button>
        </div>
    )
}
export default Contador;