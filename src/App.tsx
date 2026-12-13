import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import './App.css'

function App() {

    const [selectedCategory, setSelectedCategory] = useState("Alla kommandon")
    const [favoriteIds, setFavoriteIds] = useState<string[]>([])

    function toggleFavorite(commandId: string) {
        setFavoriteIds((previousIds) => {
            if (previousIds.includes(commandId)) {
                return previousIds.filter((id) => id !== commandId)
            }

            return [...previousIds, commandId]
        })
    }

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
                    favoriteIds={favoriteIds}
                    onToggleFavorite={toggleFavorite}
                />
            </div>
        </div>
    )
}

export default App