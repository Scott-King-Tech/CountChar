
import React from 'react'
import { useState,useEffect } from 'react'

const App = () => {


  const [text,setText] = useState("");
  const [count,setCount] = useState(0);

 useEffect(
      () => {
        setCount(text.replaceAll(" ","").length)
      },[text]
    )
 /*const handleCount = ()=>{
    setCount(text.replaceAll(" ","").length);
  }*/

 


  return (
    <div className='bg-gray-950   h-screen flex justify-center items-center'>
      <div className='bg-black w-x h-1/3 p-1 pt-3 rounded-2xl flex flex-col gap-10 ' >
        <input
         type="text"
         value={text} 
         onChange={(e) => setText(e.target.value)}
         placeholder='Enter the phrase'
         className='text-white border rounded-md'
         />
        <button className='text-sm text-black border  bg-white rounded-2xl h-8 hover:bg-black hover:text-white hover:border-white transition' 
        //onClick={handleCount}
        >number of characters</button>
        <input
         
         type='text'
         value={count}
         readOnly
         className='text-white border text-center ml-13  w-20 h-10 rounded-md'
         />
      </div>
    </div>
  )
}

export default App