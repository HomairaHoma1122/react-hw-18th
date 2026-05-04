import { useReducer, useRef, useState } from "react";


const qimatAwalia = {count: 0};

const App =() =>{
  function reduce(st,act){
    switch(act.type){
      case "afzaish":
        return{count: st.count+ act.payload};
        default:
          return{count: st.count - act.payload}
    }
  }
  function handleclick(){
     use.current++;
  }
  function handaling(){
    use.current--;
  }
   const use = useRef(0)
  const [v, getV] = useState(0);
  const [st, fan] =useReducer(reduce, qimatAwalia);

  return <>
   
     
      <h1 style={{
        textAlign: "center",
        fontSize: "32px",
        color: "pink",
        fontWeight: "bold"
      }}>Counter useStat</h1>
      <h1 style={ {
        textAlign: "center",
        fontSize: "20px",
        fontWeight: "bold"
      }}>{v}</h1>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "9px",
        margin: "20px auto"
      }}>
      <button style={{
        backgroundColor: "pink",
          padding: "9px 21px",
          border: "none",
          borderRadius: "10px",
          margin: "20px auto"}}
      onClick={() =>getV(v -2)}>Dec</button>
      <button 
          style={{
          backgroundColor: "pink",
          padding: "9px 21px",
          border: "none",
          borderRadius: "10px",
          margin: "20px auto"
        }}
      onClick={() =>getV(v +3)}>Inc</button> 
      </div>

      <div style={{border: "1px solid black"}}>
      <h1  style={{
        textAlign: "center",
        fontSize: "32px",
        color: "purple",
        fontWeight: "bold"
      }}>count whit useReducer</h1>
      <h1 
        style={ {
        textAlign: "center",
        fontSize: "20px",
        fontWeight: "bold"
      }}
      >{st.count}</h1>
      <div
       style={{
        display: "flex",
        alignItems: "center",
        gap: "9px",
        margin: "20px auto"
      }}
    >
      <button  style={{
        backgroundColor: "purple",
        color: "white",
          padding: "9px 21px",
          border: "none",
          borderRadius: "10px",
          margin: "20px auto"}}
       onClick={()=>fan({type: "afzaish", payload: 1})}>Afzaiesh</button>
      <button style={{
      backgroundColor: "purple",
      color: "white",
          padding: "9px 21px",
          border: "none",
          borderRadius: "10px",
          margin: "20px auto"}}
       onClick={()=>fan({type: "kahsh", payload: 2})}>Kahish </button>
       </div>
       </div>

       <h1 style={{textAlign: "center", color: "green"}}>counting whit useref</h1>
       <h1 style={{
        textAlign: "center"
       }}>{use.current}</h1>
       <button onClick={handleclick}>افزایش</button>
       <button onClick={handaling}>کاهش</button>
  </>;
}
export default App;