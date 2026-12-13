import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import './App.css'

function App() {

    const [selectedCategory, setSelectedCategory] = useState("Alla kommandon")

    return (
        <div className="app">
            <Header />

            <div className="app-layout">
                <Sidebar
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />

                <CommandList
                    selectedCategory={selectedCategory}
                />
            </div>
        </div>
    )
}

export default App