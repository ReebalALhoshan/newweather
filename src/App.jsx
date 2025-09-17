import { useState } from 'react'
import './App.css'
import ax from 'axios'

function App() {

  const [mydata,setMydata]=useState({})
  const [location,setLocation]= useState(``)
  const apikey = import.meta.env.VITE_weather_api_key 
  async function getData(e){
    if (e.key==='Enter'){const res=await ax.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apikey}`)

    



      setMydata(res.data)
  console.log(res.data)}

  }
 
  return (
    <>
      <div className="app">
        <div className="search">
          <input type="text" onChange={e=> setLocation(e.target.value)}
          onKeyDown={getData}
          placeholder='Enter Location'
          />
        </div>
        <div className="container">

          <div className="top">
            <div className="location">
          {mydata.name && <p>{mydata.name}</p>}
            </div>
            <div className="temp">
             {mydata.main && <h1> {mydata.main['temp'].toFixed()} &deg;</h1>}
            </div>
            <div className="description">
             {mydata.weather && <p>{mydata.weather[0].description}</p>}
            </div>
          </div>

          <div className="bottom">
            <div className="feels">
             {mydata.main && <p>{mydata.main.feels_like.toFixed()}</p>}
              <p>Feels Like</p>
            </div>
            <div className="humidity">
             {mydata.main && <p>{mydata.main.humidity}</p>}
              <p>Humidity</p>
            </div>
            <div className="wind">
              {mydata.wind && <p className='bold'>{mydata.wind.speed}</p>}
              <p>Wind Speed</p>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
