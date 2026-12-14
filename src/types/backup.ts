import type { Command } from './command'

export interface Backup {
    application: "MedActum" | "MedCommands RP";
    version: 1;
    exportedAt: string;
    commands: Command[];
    favoriteIds: string[];
}