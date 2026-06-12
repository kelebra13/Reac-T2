function SelectorColor({onCambiarColor}){
const colores=["#ff4d4d","#4da6ff","#2ecc71"]

return(
    <div style={{padding:"8px",borderRadius:"25px",marginBottom:"15px"}}>
<h3>Hermano 1: selector de color</h3>
<div
style={{display:"grid",gap:"10px",alignItems:"center",justifyContent:"center"}}>
    {
        colores.map((col)=>(
            <button
            key={col}
            onClick={()=>onCambiarColor(col)}
            style={{backgroundColor:col,width:"30px",height:"30px",borderRadius:"50%",border:"none",cursor:"pointer",alignItems:"center",justifyContent:"center",display:"flex"}}
        />))
    }
</div>
    </div>
)

}


export default SelectorColor;