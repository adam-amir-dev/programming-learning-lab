import { useState } from 'react'
import './App.css'
import Header from '../pages/GsapTo'
import SectionOne from '../pages/GsapFrom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <SectionOne />

    </>
  )
}

export default App;
