import { useState } from 'react'
import type { Command } from '../types/command'
import { copyToClipboard } from '../utils/clipboard'

interface CommandCardProps {
    command: Command;
    isFavorite: boolean;
    onToggleFavorite: (commandId: string) => void;
}

function CommandCard({
    command,
    isFavorite,
    onToggleFavorite
}: CommandCardProps) {

    const [copied, setCopied] = useState(false)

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

    return (
        <article className="command-card">

            <div className="command-card-header">
                <h3>{command.title}</h3>

                <button
                    type="button"
                    className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
                    onClick={() => onToggleFavorite(command.id)}
                    aria-label={`Favoritmarkera ${command.title}`}
                    aria-pressed={isFavorite}
                >
                    {isFavorite ? '★' : '☆'}
                </button>
            </div>

            <p>{command.text}</p>

            <button
                type="button"
                onClick={handleCopy}
                className={copied ? 'copied' : ''}
                disabled={copied}
                aria-live="polite"
            >
                {copied ? 'Kopierat!' : 'Kopiera'}
            </button>

        </article>
    )
}

export default CommandCard