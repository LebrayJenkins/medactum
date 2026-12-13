import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Command } from '../types/command'
import { categories } from '../data/categories'

interface CommandFormProps {
    onSaveCommand: (command: Command) => void;
    initialCommand?: Command;
}

function CommandForm({
    onSaveCommand,
    initialCommand
}: CommandFormProps) {

    const [title, setTitle] = useState(initialCommand?.title ?? "")
    const [text, setText] = useState(initialCommand?.text ?? "")
    const [category, setCategory] = useState(initialCommand?.category ?? "Ambulans")
    const [error, setError] = useState("")

    const isEditing = initialCommand !== undefined

    const availableCategories = categories.filter(
        (category) =>
            category !== "Alla kommandon" &&
            category !== "Favoriter"
    )

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const trimmedTitle = title.trim()
        const trimmedText = text.trim()

        if (!trimmedTitle || !trimmedText) {
            setError("Alla fält måste fyllas i.")
            return
        }

        if (!trimmedText.startsWith("/me ")) {
            setError("Kommandot måste börja med /me följt av ett mellanslag.")
            return
        }

        const savedCommand: Command = {
            id: initialCommand?.id ?? crypto.randomUUID(),
            title: trimmedTitle,
            text: trimmedText,
            category: category
        }

        onSaveCommand(savedCommand)

        setTitle("")
        setText("")
        setCategory("Ambulans")
        setError("")
    }

    return (
        <form className="command-form" onSubmit={handleSubmit}>

            <h2>
                {isEditing ? "Redigera kommando" : "Lägg till kommando"}
            </h2>

            <div className="form-group">
                <label htmlFor="command-title">Rubrik</label>

                <input
                    id="command-title"
                    type="text"
                    placeholder="Ange en rubrik"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="command-category">Kategori</label>

                <select
                    id="command-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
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
                <label htmlFor="command-text">Kommando</label>

                <textarea
                    id="command-text"
                    placeholder="/me ..."
                    value={text}
                    onChange={(event) => setText(event.target.value)}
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
                {isEditing ? "Spara ändringar" : "Spara kommando"}
            </button>

        </form>
    )
}

export default CommandForm