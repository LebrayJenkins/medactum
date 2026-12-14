import type { Command } from '../types/command'

export const commandCategories: string[] = [
    "Olycksplatsen",
    "Ambulansen",
    "Operation",
    "Mottagning",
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
        category === "Ambulans" ||
        category === "Akutmottagning"
    )
}

export function normalizeCommandCategories(
    commands: Command[]
): Command[] {

    return commands.map((command) => {

        let category = command.category

        if (category === "Ambulans") {
            category = "Ambulansen"
        }

        if (category === "Akutmottagning") {
            category = "Mottagning"
        }

        return {
            ...command,
            category
        }
    })
}