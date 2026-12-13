import { useState } from 'react'
import type { Command } from '../types/command'
import { copyToClipboard } from '../utils/clipboard'

interface CommandCardProps {
    command: Command;
}

function CommandCard({ command }: CommandCardProps) {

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
            <h3>{command.title}</h3>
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