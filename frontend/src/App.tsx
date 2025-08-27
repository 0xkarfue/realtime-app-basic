import './App.css'
import Chat from './pages/Chat'
import Landing from './pages/Landing'
import { Route, Routes } from 'react-router-dom'

function App() {

  // const socket = new WebSocket("ws://localhost:8080")

  return (
    <div>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/chat/:roomId" element={<Chat />} />
      </Routes>
    </div>
  )
}

export default App
