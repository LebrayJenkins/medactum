import { useState, useEffect } from 'react'
import Header from './components/Header'
import MainNavigation from './components/MainNavigation'
import type { Section } from './components/MainNavigation'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import BackupManager from './components/BackupManager'
import { commands } from './data/commands'
import {
    legacyCategories,
    normalizeCommandCategories
} from './data/categories'
import type { Command } from './types/command'
import type { Backup } from './types/backup'
import { loadFromStorage, saveToStorage } from './utils/storage'
import './App.css'

function App() {

    const [activeSection, setActiveSection] =
        useState<Section>("commands")

    const [selectedCategory, setSelectedCategory] =
        useState("Alla kommandon")

    const [libraryVersion, setLibraryVersion] = useState(0)

    const [searchQuery, setSearchQuery] = useState("")

    const [isRpMode, setIsRpMode] = useState<boolean>(() =>
        loadFromStorage<boolean>("medcommands-rp-mode", false) === true
    )

    const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
        loadFromStorage("medcommands-favorites", [])
    )

    const [commandList, setCommandList] = useState<Command[]>(() =>
        normalizeCommandCategories(
            loadFromStorage<Command[]>(
                "medcommands-commands",
                commands
            )
        )
    )

    const visibleLegacyCategories = legacyCategories.filter(
        (category) =>
            category === selectedCategory ||
            commandList.some(
                (command) => command.category === category
            )
    )

    useEffect(() => {
        saveToStorage("medcommands-favorites", favoriteIds)
    }, [favoriteIds])

    useEffect(() => {
        saveToStorage("medcommands-commands", commandList)
    }, [commandList])

    useEffect(() => {
        saveToStorage("medcommands-rp-mode", isRpMode)
    }, [isRpMode])

    function toggleRpMode() {
        setIsRpMode((previous) => !previous)
    }

    function toggleFavorite(commandId: string) {

        setFavoriteIds((previousIds) => {

            if (previousIds.includes(commandId)) {
                return previousIds.filter(
                    (id) => id !== commandId
                )
            }

            return [...previousIds, commandId]
        })
    }

    function addCommand(newCommand: Command) {

        setCommandList((previousCommands) => [
            ...previousCommands,
            newCommand
        ])
    }

    function updateCommand(updatedCommand: Command) {

        setCommandList((previousCommands) =>
            previousCommands.map((command) =>
                command.id === updatedCommand.id
                    ? updatedCommand
                    : command
            )
        )
    }

    function deleteCommand(commandId: string) {

        setCommandList((previousCommands) =>
            previousCommands.filter((command) =>
                command.id !== commandId
            )
        )

        setFavoriteIds((previousIds) =>
            previousIds.filter((id) => id !== commandId)
        )
    }

    function handleImportBackup(backup: Backup) {

        setCommandList(
            normalizeCommandCategories(backup.commands)
        )

        setFavoriteIds(backup.favoriteIds)
        setSelectedCategory("Alla kommandon")
        setSearchQuery("")
        setLibraryVersion((previous) => previous + 1)
    }

    return (
        <div className="app">

            <Header
                isRpMode={isRpMode}
                onToggleRpMode={toggleRpMode}
            />

            <MainNavigation
                activeSection={activeSection}
                onSectionChange={setActiveSection}
            />

            {activeSection === "commands" && (

                <div className="app-layout">

                    <div className="sidebar-container">

                        <Sidebar
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                            visibleLegacyCategories={
                                visibleLegacyCategories
                            }
                        />

                        {!isRpMode && (
                            <BackupManager
                                commands={commandList}
                                favoriteIds={favoriteIds}
                                onImportBackup={handleImportBackup}
                            />
                        )}

                    </div>

                    <CommandList
                        key={`${libraryVersion}-${isRpMode}`}
                        commands={commandList}
                        selectedCategory={selectedCategory}
                        favoriteIds={favoriteIds}
                        isRpMode={isRpMode}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        onToggleFavorite={toggleFavorite}
                        onAddCommand={addCommand}
                        onUpdateCommand={updateCommand}
                        onDeleteCommand={deleteCommand}
                    />

                </div>

            )}

            {activeSection === "medications" && (

                <main className="section-placeholder">

                    <h2>Läkemedel</h2>

                    <p>
                        Ett sökbart läkemedelsregister med information
                        om läkemedel och deras effekter.
                    </p>

                    <span>Under utveckling</span>

                </main>

            )}

            {activeSection === "follow-ups" && (

                <main className="section-placeholder">

                    <h2>Återbesök</h2>

                    <p>
                        Frågor, checklistor och kommandon
                        för återbesök inom sjukvårdsrollspel.
                    </p>

                    <span>Under utveckling</span>

                </main>

            )}

            {activeSection === "psychology" && (

                <main className="section-placeholder">

                    <h2>Psykologi</h2>

                    <p>
                        Kunskapsbank, samtalsteknik och
                        samtalsunderlag för psykologiskt rollspel.
                    </p>

                    <span>Under utveckling</span>

                </main>

            )}

        </div>
    )
}

export default App