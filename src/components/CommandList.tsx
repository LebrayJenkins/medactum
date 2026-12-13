import { useState } from 'react'
import type { Command } from '../types/command'
import CommandCard from './CommandCard'
import CommandForm from './CommandForm'
import './CommandList.css'

interface CommandListProps {
    commands: Command[];
    selectedCategory: string;
    favoriteIds: string[];
    isRpMode: boolean;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    onToggleFavorite: (commandId: string) => void;
    onAddCommand: (command: Command) => void;
    onUpdateCommand: (command: Command) => void;
    onDeleteCommand: (commandId: string) => void;
}

function CommandList({
    commands,
    selectedCategory,
    favoriteIds,
    isRpMode,
    searchQuery,
    onSearchChange,
    onToggleFavorite,
    onAddCommand,
    onUpdateCommand,
    onDeleteCommand
}: CommandListProps) {

    const [showForm, setShowForm] = useState(false)

    const [editingCommand, setEditingCommand] =
        useState<Command | null>(null)

    const normalizedQuery = searchQuery.toLowerCase().trim()

    const filteredCommands = commands.filter((command) => {

        const matchesCategory =
            selectedCategory === "Alla kommandon" ||
            (selectedCategory === "Favoriter"
                ? favoriteIds.includes(command.id)
                : command.category === selectedCategory)

        const matchesSearch =
            command.title.toLowerCase().includes(normalizedQuery) ||
            command.text.toLowerCase().includes(normalizedQuery)

        return matchesCategory && matchesSearch
    })

    function handleSaveCommand(command: Command) {

        if (editingCommand) {
            onUpdateCommand(command)
        } else {
            onAddCommand(command)
        }

        setEditingCommand(null)
        setShowForm(false)
    }

    function handleEditCommand(command: Command) {
        setEditingCommand(command)
        setShowForm(true)
    }

    function handleDeleteCommand(commandId: string) {

        onDeleteCommand(commandId)

        if (editingCommand?.id === commandId) {
            setEditingCommand(null)
            setShowForm(false)
        }
    }

    function handleToggleForm() {

        setEditingCommand(null)
        setShowForm((previous) => !previous)
    }

    return (
        <main className="command-list">

            <div className="command-list-header">

                <h2>{selectedCategory}</h2>

                {!isRpMode && (
                    <button
                        type="button"
                        className="add-command-button"
                        onClick={handleToggleForm}
                        aria-expanded={showForm}
                    >
                        {showForm
                            ? 'Avbryt'
                            : '+ Lägg till kommando'}
                    </button>
                )}

            </div>

            {!isRpMode && showForm && (
                <CommandForm
                    key={editingCommand?.id ?? "new"}
                    initialCommand={editingCommand ?? undefined}
                    onSaveCommand={handleSaveCommand}
                />
            )}

            <input
                id="command-search"
                name="command-search"
                type="search"
                placeholder="Sök efter kommando..."
                aria-label="Sök efter kommando"
                value={searchQuery}
                onChange={(event) =>
                    onSearchChange(event.target.value)
                }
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
                    isRpMode={isRpMode}
                    onToggleFavorite={onToggleFavorite}
                    onEditCommand={handleEditCommand}
                    onDeleteCommand={handleDeleteCommand}
                />
            ))}

        </main>
    )
}

export default CommandList