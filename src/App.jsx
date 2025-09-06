import { useState } from 'react'

import './App.css'

function App() {
  const[city,setCity]=useState(null);
  const[whether,setWhether]=useState('');

   const Search = async()=>{
    const apiKey='c5bbdaf31f5b262ff47615263d9cfbd5';
    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`);
    const data=response.json();
    console.log(data);
    setCity(data);
  
  }

  return (
    <>
    <div>
    <input type='test' placeholder='Enter the city name.......' />
    <button onClick={Search}>Search</button>
    </div>
    <div>
      <p>{whether.pressure}</p>
      <p>{whether.humidity}</p>
      <p>{whether.clouds}</p>
    </div>
    </>
  )
}

export default App
