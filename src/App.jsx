import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./component/Navbar"
import Offersection from "./component/Offersection"
import Appleimage from  "./component/Appleimage"
import Macbook from './component/Macbook'
import Hero from "./component/Hero"
import Hero2 from "./component/Hero2"
import Footer from "./component/Footer/"


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<Navbar/>

<Offersection/>

<Appleimage/>
<Macbook/>
<Hero/>
<Hero2/>
<Footer/>

    </>
  )
}

export default App
