import { useState, useRef, useEffect } from 'react'
import type { ChangeEvent } from 'react'
import type { Command } from '../types/command'
import type { Backup } from '../types/backup'
import { exportBackup, importBackup } from '../utils/backup'
import './BackupManager.css'

interface BackupManagerProps {
    commands: Command[];
    favoriteIds: string[];
    onImportBackup: (backup: Backup) => void;
}

function BackupManager({
    commands,
    favoriteIds,
    onImportBackup
}: BackupManagerProps) {

    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const [isImporting, setIsImporting] = useState(false)

    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!message) return

        const timeout = setTimeout(() => {
            setMessage("")
        }, 3000)

        return () => clearTimeout(timeout)
    }, [message])

    useEffect(() => {
        if (!error) return

        const timeout = setTimeout(() => {
            setError("")
        }, 6000)

        return () => clearTimeout(timeout)
    }, [error])

    function handleExport() {
        setError("")
        setMessage("")

        try {
            exportBackup(commands, favoriteIds)
            setMessage("Säkerhetskopian har skapats.")
        } catch {
            setError("Det gick inte att exportera säkerhetskopian.")
        }
    }

    async function handleImport(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0]

        event.target.value = ""

        if (!file) {
            return
        }

        setError("")
        setMessage("")
        setIsImporting(true)

        try {
            const backup = await importBackup(file)

            const confirmed = window.confirm(
                `Säkerhetskopian innehåller ${backup.commands.length} kommandon och ${backup.favoriteIds.length} favoriter.\n\n` +
                "Importen ersätter alla dina befintliga kommandon och favoriter.\n\n" +
                "Vill du fortsätta?"
            )

            if (!confirmed) {
                return
            }

            onImportBackup(backup)

            setMessage("Säkerhetskopian har importerats.")

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Det gick inte att importera säkerhetskopian."
            )
        } finally {
            setIsImporting(false)
        }
    }

    return (
        <section className="backup-manager">

            <h2>Säkerhetskopiering</h2>

            <p className="backup-description">
                Spara eller återställ dina kommandon och favoriter.
            </p>

            <div className="backup-actions">

                <button
                    type="button"
                    className="backup-button"
                    onClick={handleExport}
                    disabled={isImporting}
                >
                    Exportera säkerhetskopia
                </button>

                <button
                    type="button"
                    className="backup-button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isImporting}
                >
                    {isImporting
                        ? "Importerar..."
                        : "Importera säkerhetskopia"}
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    onChange={handleImport}
                    hidden
                />

            </div>

            {message && (
                <p className="backup-success" role="status">
                    {message}
                </p>
            )}

            {error && (
                <p className="backup-error" role="alert">
                    {error}
                </p>
            )}

        </section>
    )
}

export default BackupManager