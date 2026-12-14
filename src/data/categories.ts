import type { Command } from '../types/command'

export const commandCategories: string[] = [
    "Olycksplatsen",
    "Ambulansen",
    "Operation",
    "Akutmottagning",
    "Sårskador",
    "Frakturer"
    
]

export const categories: string[] = [
    "Alla kommandon",
    "Favoriter",
    ...commandCategories
]

export const legacyCategories: string[] = [
    "Läkemedel",
    "Återbesök",
    "Psykologi"
]

export function isValidCommandCategory(category: string): boolean {
    return (
        commandCategories.includes(category) ||
        legacyCategories.includes(category) ||
        category === "Ambulans"
    )
}

export function normalizeCommandCategories(
    commands: Command[]
): Command[] {

    return commands.map((command) => ({
        ...command,
        category: command.category === "Ambulans"
            ? "Ambulansen"
            : command.category
    }))
}