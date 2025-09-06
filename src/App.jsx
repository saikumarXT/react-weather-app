import { useState } from 'react'

import './App.css'

function App() {
  const[city,setCity]=useState('');
  const[whether,setWhether]=useState(null);

   const Search = async()=>{
    const API_KEY='c5bbdaf31f5b262ff47615263d9cfbd5';
    try{
    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
    const data= await response.json();
    console.log(data);
    setWhether(data);
    }
    catch(err){
      console.log(err.message)
    }
  }

  return (
    <>
    <div>
    <input type='text' placeholder='Enter the city name.......' 
    value={city}
    onChange={(e) => setCity(e.target.value)} />

    <button onClick={Search}>Search</button>
    </div>

    {whether && whether.main && (
  <div>
    <p>🌡 Temperature: {whether.main.temp}°C</p>
    <p>☁ Condition: {whether.weather[0].description}</p>
    <p>💧 Humidity: {whether.main.humidity}%</p>
  </div>
)}

    </>
  )
}

export default App
