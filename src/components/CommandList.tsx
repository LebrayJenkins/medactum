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

    const [editingCommandId, setEditingCommandId] =
        useState<string | null>(null)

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

    function handleAddCommand(command: Command) {

        onAddCommand(command)
        setShowForm(false)
    }

    function handleUpdateCommand(command: Command) {

        onUpdateCommand(command)
        setEditingCommandId(null)
    }

    function handleEditCommand(command: Command) {

        setShowForm(false)
        setEditingCommandId(command.id)
    }

    function handleCancelEdit() {

        setEditingCommandId(null)
    }

    function handleDeleteCommand(commandId: string) {

        onDeleteCommand(commandId)

        if (editingCommandId === commandId) {
            setEditingCommandId(null)
        }
    }

    function handleToggleForm() {

        setEditingCommandId(null)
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
                    key="new"
                    onSaveCommand={handleAddCommand}
                />
            )}

            <input
                id="command-search"
                name="command-search"
                type="search"
                placeholder="Sök efter kommando..."
                aria-label="Sök efter kommando"
                value={searchQuery}
                onChange={(event) => {
                    setEditingCommandId(null)
                    onSearchChange(event.target.value)
                }}
            />

            {filteredCommands.length === 0 && (
                <p className="empty-message">
                    Inga matchande kommandon hittades.
                </p>
            )}

            {filteredCommands.map((command) => {

                if (
                    !isRpMode &&
                    editingCommandId === command.id
                ) {
                    return (
                        <div
                            key={command.id}
                            className="inline-edit-container"
                        >
                            <CommandForm
                                initialCommand={command}
                                onSaveCommand={handleUpdateCommand}
                            />

                            <button
                                type="button"
                                className="cancel-edit-button"
                                onClick={handleCancelEdit}
                            >
                                Avbryt redigering
                            </button>
                        </div>
                    )
                }

                return (
                    <CommandCard
                        key={command.id}
                        command={command}
                        isFavorite={favoriteIds.includes(command.id)}
                        isRpMode={isRpMode}
                        onToggleFavorite={onToggleFavorite}
                        onEditCommand={handleEditCommand}
                        onDeleteCommand={handleDeleteCommand}
                    />
                )
            })}

        </main>
    )
}

export default CommandList