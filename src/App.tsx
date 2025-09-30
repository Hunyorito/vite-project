import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import "bootstrap"
function App() {
  //const [count, setCount] = useState(0)
  const [width, setWidth]=useState(200)
  const [frame,setFram]=useState(8)
  const[color, setColor]=useState("#000000ff")
  const[lurl, setUrl]=useState("https://i.imgur.com/O89vfci.jpeg")
  /*
  try{
    

  }catch{
    
  }*/


  return (
    <>
      <div className='div1'>
        <label >Másik kép lehetőség </label>
        <input type="text" value={lurl} onChange={k=>setUrl(k.currentTarget.value)}></input><br></br>
        <label >A kép szélessége: </label>
        <input type="number" value={width} onChange={e=> setWidth(parseInt(e.currentTarget.value))}></input><br></br>
        <label >A képkeret vastagsága: </label>
        <input type="number" value={frame} onChange={i=>setFram(parseInt(i.currentTarget.value))}></input><br></br>
        <label >A képkeret színe </label>
       
        <input type="color" value={color} onChange={l=>setColor((l.currentTarget.value))}></input><br></br>
        <div>
            <img src={lurl} style={{
              width:width+"px",
              border: frame+"px "+"solid "+ color
              
              

            }}  />
            <p> `Widt: {width} , Frame {frame}, Color: {color}`</p>
        </div>
        


      </div>
    </>
  )
}

export default App
