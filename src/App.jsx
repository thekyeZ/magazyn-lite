import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.scss'
import Products from "./features/products/Products.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      {/*<h1>Magazyn Lite</h1>*/}
        <Products />
    </>
  )
}

export default App
