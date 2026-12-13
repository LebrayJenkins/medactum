import { useState } from 'react'
import type { Command } from '../types/command'
import { copyToClipboard } from '../utils/clipboard'
import './CommandCard.css'

interface CommandCardProps {
    command: Command;
    isFavorite: boolean;
    onToggleFavorite: (commandId: string) => void;
    onEditCommand: (command: Command) => void;
    onDeleteCommand: (commandId: string) => void;
}

function CommandCard({
    command,
    isFavorite,
    onToggleFavorite,
    onEditCommand,
    onDeleteCommand
}: CommandCardProps) {

    const [copied, setCopied] = useState(false)

    const hasTitle = command.title.trim().length > 0
    const commandLabel = hasTitle ? command.title : command.text

    async function handleCopy() {
        try {
            await copyToClipboard(command.text)
            setCopied(true)

            setTimeout(() => {
                setCopied(false)
            }, 2000)

        } catch (error) {
            console.error('Failed to copy command:', error)
        }
    }

    function handleDelete() {
        const confirmed = window.confirm(
            `Är du säker på att du vill radera "${commandLabel}"?`
        )

        if (confirmed) {
            onDeleteCommand(command.id)
        }
    }

    return (
        <article className="command-card">

            <div className="command-card-header">
                <h3>{commandLabel}</h3>

                <button
                    type="button"
                    className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
                    onClick={() => onToggleFavorite(command.id)}
                    aria-label={`Favoritmarkera ${commandLabel}`}
                    aria-pressed={isFavorite}
                >
                    {isFavorite ? '★' : '☆'}
                </button>
            </div>

            {hasTitle && (
                <p>{command.text}</p>
            )}

            <div className="command-card-actions">

                <button
                    type="button"
                    onClick={handleCopy}
                    className={copied ? 'copied' : ''}
                    disabled={copied}
                    aria-live="polite"
                >
                    {copied ? 'Kopierat!' : 'Kopiera'}
                </button>

                <div className="command-card-management">

                    <button
                        type="button"
                        className="edit-button"
                        onClick={() => onEditCommand(command)}
                        aria-label={`Redigera ${commandLabel}`}
                    >
                        Redigera
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        onClick={handleDelete}
                        aria-label={`Radera ${commandLabel}`}
                    >
                        Radera
                    </button>

                </div>

            </div>

        </article>
    )
}

export default CommandCard