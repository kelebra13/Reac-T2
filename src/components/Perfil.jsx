function Perfil({nombre,rol,activo}){
    return(

        <div
        style={{
            border:"1px solid black",
            padding:"10px",
            margin:"10px",
            borderRadius:"5px",
            maxWidth:"300px",
            backgroundColor:activo ? "lightgreen" : "lightcoral",
            color:activo ? "green" : "red",
        }}
        >
        <h2>Perfil de usuario</h2>        
            <p><strong>Nombre:</strong> {nombre}</p>
            <p><strong>Rol:</strong> {rol}</p>
            <span style={{color:activo ? "green" : "red"}}>
                <strong>Estado:</strong> {activo ? "Activo" : "Inactivo"}
            </span>
        </div>
    )
}
export default Perfil;