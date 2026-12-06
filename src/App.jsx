import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-dvw h-dvh flex items-center justify-center">
    <button className="btn btn-primary">click</button>

    </div>
  )
}

export default App
