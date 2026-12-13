import Header from './components/Header'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />

      <div className="app-layout">
        <Sidebar />
        <CommandList />
      </div>
    </div>
  )
}

export default App