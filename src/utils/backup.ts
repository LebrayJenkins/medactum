import type { Command } from '../types/command'
import type { Backup } from '../types/backup'
import { categories } from '../data/categories'

export function exportBackup(
    commands: Command[],
    favoriteIds: string[]
): void {

    const backup: Backup = {
        application: "MedActum",
        version: 1,
        exportedAt: new Date().toISOString(),
        commands: commands,
        favoriteIds: favoriteIds
    }

    const json = JSON.stringify(backup, null, 4)

    const blob = new Blob([json], {
        type: "application/json"
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")

    const date = new Date().toISOString().split("T")[0]

    link.href = url
    link.download = `medactum-backup-${date}.json`

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => {
        URL.revokeObjectURL(url)
    }, 1000)
}

function isObject(
    value: unknown
): value is Record<string, unknown> {

    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
}

function isValidCommand(value: unknown): value is Command {

    if (!isObject(value)) {
        return false
    }

    return (
        typeof value.id === "string" &&
        value.id.trim().length > 0 &&
        typeof value.title === "string" &&
        typeof value.text === "string" &&
        value.text.trim().startsWith("/me ") &&
        typeof value.category === "string" &&
        categories.includes(value.category) &&
        value.category !== "Alla kommandon" &&
        value.category !== "Favoriter"
    )
}

function isValidBackup(value: unknown): value is Backup {

    if (!isObject(value)) {
        return false
    }

    if (
        (
            value.application !== "MedActum" &&
            value.application !== "MedCommands RP"
        ) ||
        value.version !== 1 ||
        typeof value.exportedAt !== "string" ||
        !Number.isFinite(Date.parse(value.exportedAt))
    ) {
        return false
    }

    if (
        !Array.isArray(value.commands) ||
        !value.commands.every(isValidCommand)
    ) {
        return false
    }

    if (
        !Array.isArray(value.favoriteIds) ||
        !value.favoriteIds.every(
            (id: unknown) => typeof id === "string"
        )
    ) {
        return false
    }

    const commandIds = new Set(
        value.commands.map((command) => command.id)
    )

    if (commandIds.size !== value.commands.length) {
        return false
    }

    if (
        new Set(value.favoriteIds).size !== value.favoriteIds.length
    ) {
        return false
    }

    return value.favoriteIds.every(
        (id) => commandIds.has(id)
    )
}

export async function importBackup(file: File): Promise<Backup> {

    const content = await file.text()

    let data: unknown

    try {
        data = JSON.parse(content)
    } catch {
        throw new Error("Filen innehåller ogiltig JSON.")
    }

    if (!isValidBackup(data)) {
        throw new Error(
            "Filen är inte en giltig säkerhetskopia för MedActum."
        )
    }

    return data
}