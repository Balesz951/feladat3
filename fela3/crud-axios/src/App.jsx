import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    const saved = localStorage.getItem('myInput')
    if (saved) setInputValue(saved)
  }, [])

  const handleSave = () => {
    localStorage.setItem('myInput', inputValue)
  }

  
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <>
      <h1>Gyakorlás</h1>

      <div className="status-box">
        <h2>{isOnline ? 'Online' : 'Offline'}</h2>
      </div>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>

      <div className="card">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Írj be valamit..."
        />
        <button onClick={handleSave}>Mentés localStorage-ba</button>
      </div>
    </>
  )
}
