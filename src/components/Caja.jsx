function Caja ({colorActual}){
    return(
        <div>
<h3>Hermano 2: Vista de la caja</h3>
<div style={{color:colorActual}} > color actual:{colorActual}</div>
<div style={{backgroundColor:colorActual,width:"80%",height:"80px",borderRadius:"10px",border:"1px solid #ccc",padding:"10px",display:"flex",margin: "0 auto",}}>
   
</div>

        </div>
    )
}
export default Caja