import type { Command } from './command'

export interface CommandLibrary {
    commands: Command[];
    knownDefaultIds: string[];
}