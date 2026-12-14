import type { Command } from '../types/command'
import type { CommandLibrary } from '../types/commandLibrary'
import { commands as defaultCommands } from '../data/commands'
import { normalizeCommandCategories } from '../data/categories'
import { loadFromStorage, saveToStorage } from './storage'

const STORAGE_KEY = "medactum-command-library"

const LEGACY_STORAGE_KEY = "medcommands-commands"

const LEGACY_DEFAULT_IDS = [
    "1",
    "2",
    "3",
    "4",
    "5"
]

export function mergeDefaultCommands(
    library: CommandLibrary,
    defaults: Command[]
): CommandLibrary {

    const knownIds = new Set(library.knownDefaultIds)

    const existingIds = new Set(
        library.commands.map((command) => command.id)
    )

    const mergedCommands = [...library.commands]

    for (const command of defaults) {

        if (
            !knownIds.has(command.id) &&
            !existingIds.has(command.id)
        ) {
            mergedCommands.push({ ...command })
            existingIds.add(command.id)
        }

        knownIds.add(command.id)
    }

    return {
        commands: normalizeCommandCategories(mergedCommands),
        knownDefaultIds: [...knownIds]
    }
}

export function loadCommandLibrary(): CommandLibrary {

    const savedLibrary =
        loadFromStorage<CommandLibrary | null>(
            STORAGE_KEY,
            null
        )

    if (savedLibrary !== null) {

        return mergeDefaultCommands(
            savedLibrary,
            defaultCommands
        )
    }

    const legacyCommands =
        loadFromStorage<Command[] | null>(
            LEGACY_STORAGE_KEY,
            null
        )

    if (legacyCommands !== null) {

        return mergeDefaultCommands(
            {
                commands: legacyCommands,
                knownDefaultIds: LEGACY_DEFAULT_IDS
            },
            defaultCommands
        )
    }

    return mergeDefaultCommands(
        {
            commands: [],
            knownDefaultIds: []
        },
        defaultCommands
    )
}

export function saveCommandLibrary(
    library: CommandLibrary
): void {

    saveToStorage(STORAGE_KEY, library)
}

export function restoreCommandLibrary(
    commands: Command[],
    previousLibrary: CommandLibrary
): CommandLibrary {

    return {
        commands: normalizeCommandCategories(commands),

        knownDefaultIds: [
            ...new Set([
                ...previousLibrary.knownDefaultIds,
                ...LEGACY_DEFAULT_IDS,
                ...defaultCommands.map(
                    (command) => command.id
                )
            ])
        ]
    }
}