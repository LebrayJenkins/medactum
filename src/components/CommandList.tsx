import { useState } from 'react'
import { commands } from '../data/commands'
import CommandCard from './CommandCard'

interface CommandListProps {
    selectedCategory: string;
    favoriteIds: string[];
    onToggleFavorite: (commandId: string) => void;
}

function CommandList({
    selectedCategory,
    favoriteIds,
    onToggleFavorite
}: CommandListProps) {

    const [searchQuery, setSearchQuery] = useState("")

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

    return (
        <main className="command-list">
            <h2>{selectedCategory}</h2>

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