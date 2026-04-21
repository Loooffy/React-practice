import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setNumber(e.key.charCodeAt(0))
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <>
      <div className="container">
        <h3>ASCII Converter</h3>
        <h1>ASCII value: {number}</h1>
      </div>
    </>
  )
}

export default App
