import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Command } from '../types/command'
import {
    commandCategories,
    legacyCategories
} from '../data/categories'
import './CommandForm.css'

interface CommandFormProps {
    onSaveCommand: (command: Command) => void;
    initialCommand?: Command;
}

function removeCommandPrefix(text: string): string {
    return text.trim()
        .replace(/^(?:\/me(?:\s+|$))+/i, "")
        .trim()
}

function CommandForm({
    onSaveCommand,
    initialCommand
}: CommandFormProps) {

    const [title, setTitle] =
        useState(initialCommand?.title ?? "")

    const [text, setText] = useState(
        removeCommandPrefix(initialCommand?.text ?? "")
    )

    const [category, setCategory] = useState(
        initialCommand?.category ?? "Olycksplatsen"
    )

    const [error, setError] = useState("")

    const isEditing = initialCommand !== undefined

    const availableCategories =
        initialCommand &&
        legacyCategories.includes(initialCommand.category)
            ? [...commandCategories, initialCommand.category]
            : commandCategories

    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault()

        const trimmedTitle = title.trim()
        const trimmedText = removeCommandPrefix(text)

        if (!trimmedText) {
            setError("Du måste ange ett kommando.")
            return
        }

        const savedCommand: Command = {
            id: initialCommand?.id ?? crypto.randomUUID(),
            title: trimmedTitle,
            text: `/me ${trimmedText}`,
            category: category
        }

        onSaveCommand(savedCommand)

        setTitle("")
        setText("")
        setCategory("Olycksplatsen")
        setError("")
    }

    return (
        <form className="command-form" onSubmit={handleSubmit}>

            <h2>
                {isEditing
                    ? "Redigera kommando"
                    : "Lägg till kommando"}
            </h2>

            <div className="form-group">

                <label htmlFor="command-title">
                    Rubrik (frivillig)
                </label>

                <input
                    id="command-title"
                    type="text"
                    placeholder="Ange en rubrik om du vill"
                    value={title}
                    onChange={(event) =>
                        setTitle(event.target.value)
                    }
                />

            </div>

            <div className="form-group">

                <label htmlFor="command-category">
                    Kategori
                </label>

                <select
                    id="command-category"
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value)
                    }
                    required
                >
                    {availableCategories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

            </div>

            <div className="form-group">

                <label htmlFor="command-text">
                    Kommando (/me läggs till automatiskt)
                </label>

                <textarea
                    id="command-text"
                    placeholder="Exempel: kontrollerar patientens puls"
                    value={text}
                    onChange={(event) =>
                        setText(event.target.value)
                    }
                    rows={4}
                    required
                />

            </div>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <button type="submit">
                {isEditing
                    ? "Spara ändringar"
                    : "Spara kommando"}
            </button>

        </form>
    )
}

export default CommandForm