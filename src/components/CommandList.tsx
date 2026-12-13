import { useState } from 'react'
import type { Command } from '../types/command'
import CommandCard from './CommandCard'
import CommandForm from './CommandForm'

interface CommandListProps {
    commands: Command[];
    selectedCategory: string;
    favoriteIds: string[];
    onToggleFavorite: (commandId: string) => void;
    onAddCommand: (command: Command) => void;
}

function CommandList({
    commands,
    selectedCategory,
    favoriteIds,
    onToggleFavorite,
    onAddCommand
}: CommandListProps) {

    const [searchQuery, setSearchQuery] = useState("")
    const [showForm, setShowForm] = useState(false)

    const filteredCommands = commands.filter((command) => {

        const matchesCategory =
            selectedCategory === "Alla kommandon" ||
            (selectedCategory === "Favoriter"
                ? favoriteIds.includes(command.id)
                : command.category === selectedCategory)

        const matchesSearch =
            command.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
            command.text.toLowerCase().includes(searchQuery.toLowerCase().trim())

        return matchesCategory && matchesSearch
    })

    function handleAddCommand(command: Command) {
        onAddCommand(command)
        setShowForm(false)
    }

    return (
        <main className="command-list">

            <div className="command-list-header">
                <h2>{selectedCategory}</h2>

                <button
                    type="button"
                    className="add-command-button"
                    onClick={() => setShowForm((previous) => !previous)}
                    aria-expanded={showForm}
                >
                    {showForm ? 'Avbryt' : '+ Lägg till kommando'}
                </button>
            </div>

            {showForm && (
                <CommandForm onAddCommand={handleAddCommand} />
            )}

            <input
                type="search"
                placeholder="Sök efter kommando..."
                aria-label="Sök efter kommando"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
            />

            {filteredCommands.length === 0 && (
                <p className="empty-message">
                    Inga matchande kommandon hittades.
                </p>
            )}

            {filteredCommands.map((command) => (
                <CommandCard
                    key={command.id}
                    command={command}
                    isFavorite={favoriteIds.includes(command.id)}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </main>
    )
}

export default CommandList