import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import { commands } from './data/commands'
import type { Command } from './types/command'
import './App.css'

function App() {

    const [selectedCategory, setSelectedCategory] = useState("Alla kommandon")
    const [favoriteIds, setFavoriteIds] = useState<string[]>([])
    const [commandList, setCommandList] = useState<Command[]>(commands)

    function toggleFavorite(commandId: string) {
        setFavoriteIds((previousIds) => {
            if (previousIds.includes(commandId)) {
                return previousIds.filter((id) => id !== commandId)
            }

            return [...previousIds, commandId]
        })
    }

    function addCommand(newCommand: Command) {
        setCommandList((previousCommands) => [
            ...previousCommands,
            newCommand
        ])
    }

    function updateCommand(updatedCommand: Command) {
        setCommandList((previousCommands) =>
            previousCommands.map((command) =>
                command.id === updatedCommand.id
                    ? updatedCommand
                    : command
            )
        )
    }

    function deleteCommand(commandId: string) {
        setCommandList((previousCommands) =>
            previousCommands.filter((command) =>
                command.id !== commandId
            )
        )

        setFavoriteIds((previousIds) =>
            previousIds.filter((id) => id !== commandId)
        )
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
                    commands={commandList}
                    selectedCategory={selectedCategory}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={toggleFavorite}
                    onAddCommand={addCommand}
                    onUpdateCommand={updateCommand}
                    onDeleteCommand={deleteCommand}
                />
            </div>
        </div>
    )
}

export default App