import { useState } from 'react'
import './App.css'
import NumberOfTimesRendered from './custom-hooks/numRendred'
function App() {
  const [val, setVal] = useState('')
  return (
    <>
      <input onChange={(e) => setVal(e.target.value)} />
      <NumberOfTimesRendered/>
    </>
  )
}

export default App
