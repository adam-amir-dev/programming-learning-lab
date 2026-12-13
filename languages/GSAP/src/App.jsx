import { useState } from 'react'
import './App.css'
import GsapTo from '../pages/GsapTo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>hello</h1>
      <GsapTo />

    </>
  )
}

export default App;
