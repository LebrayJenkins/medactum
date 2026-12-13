import { useState } from 'react'
import type { Command } from '../types/command'
import { copyToClipboard } from '../utils/clipboard'
import './CommandCard.css'

interface CommandCardProps {
    command: Command;
    isFavorite: boolean;
    isRpMode: boolean;
    onToggleFavorite: (commandId: string) => void;
    onEditCommand: (command: Command) => void;
    onDeleteCommand: (commandId: string) => void;
}

function CommandCard({
    command,
    isFavorite,
    isRpMode,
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

                {!isRpMode && (

                    <div className="command-card-management">

                        <button
                            type="button"
                            className="edit-button icon-button"
                            onClick={() => onEditCommand(command)}
                            aria-label={`Redigera ${commandLabel}`}
                            title="Redigera kommando"
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                focusable="false"
                            >
                                <path d="M16 3l5 5L8 21H3v-5L16 3z" />
                                <path d="M13 6l5 5" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className="delete-button icon-button"
                            onClick={handleDelete}
                            aria-label={`Radera ${commandLabel}`}
                            title="Radera kommando"
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                focusable="false"
                            >
                                <path d="M3 6h18" />
                                <path d="M5 6l1 15h12l1-15" />
                                <path d="M9 6V3h6v3" />
                                <path d="M10 10v7" />
                                <path d="M14 10v7" />
                            </svg>
                        </button>

                    </div>

                )}

            </div>

        </article>
    )
}

export default CommandCard