import { useState, useEffect } from 'react'
import Header from './components/Header'
import MainNavigation from './components/MainNavigation'
import type { Section } from './components/MainNavigation'
import Sidebar from './components/Sidebar'
import CommandList from './components/CommandList'
import BackupManager from './components/BackupManager'
import { legacyCategories } from './data/categories'
import type { Command } from './types/command'
import type { Backup } from './types/backup'
import type { CommandLibrary } from './types/commandLibrary'
import { loadFromStorage, saveToStorage } from './utils/storage'
import {
    loadCommandLibrary,
    saveCommandLibrary,
    restoreCommandLibrary
} from './utils/commandLibrary'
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

    const [commandLibrary, setCommandLibrary] =
        useState<CommandLibrary>(loadCommandLibrary)

    const commandList = commandLibrary.commands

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
        saveCommandLibrary(commandLibrary)
    }, [commandLibrary])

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

        setCommandLibrary((previousLibrary) => ({
            ...previousLibrary,

            commands: [
                ...previousLibrary.commands,
                newCommand
            ]
        }))
    }

    function updateCommand(updatedCommand: Command) {

        setCommandLibrary((previousLibrary) => ({
            ...previousLibrary,

            commands: previousLibrary.commands.map(
                (command) =>
                    command.id === updatedCommand.id
                        ? updatedCommand
                        : command
            )
        }))
    }

    function deleteCommand(commandId: string) {

        setCommandLibrary((previousLibrary) => ({
            ...previousLibrary,

            commands: previousLibrary.commands.filter(
                (command) => command.id !== commandId
            )
        }))

        setFavoriteIds((previousIds) =>
            previousIds.filter(
                (id) => id !== commandId
            )
        )
    }

    function handleImportBackup(backup: Backup) {

        setCommandLibrary((previousLibrary) =>
            restoreCommandLibrary(
                backup.commands,
                previousLibrary
            )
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
                            visibleLegacyCategories={visibleLegacyCategories}
                            commands={commandList}
                            favoriteIds={favoriteIds}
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

            {activeSection === "care-guides" && (

                <main className="section-placeholder">

                    <h2>Vårdguider</h2>

                    <p>
                        Information, frågor, checklistor och relevanta
                        kommandon för olika vårdsituationer inom
                        sjukvårdsrollspel.
                    </p>

                    <span>Under utveckling</span>

                </main>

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

            {activeSection === "psychology" && (

                <main className="section-placeholder">

                    <h2>Psykologi</h2>

                    <p>
                        Skapa egna samtalsmallar och frågeformulär.
                        Bygg en personlig kunskapsbank om psykologi,
                        psykiska tillstånd och samtalsmetodik inom rollspel.
                    </p>

                    <span>Under utveckling</span>

                </main>

            )}

        </div>
    )
}

export default App