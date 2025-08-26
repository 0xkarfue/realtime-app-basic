import './App.css'
import Landing from './pages/Landing'

function App() {

  const socket = new WebSocket("ws://localhost:8080")

  return (
    <div>
      <Landing/>
    </div>
  )
}

export default App
