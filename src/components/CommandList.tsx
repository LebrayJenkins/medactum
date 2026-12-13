import { commands } from '../data/commands'
import CommandCard from './CommandCard'

function CommandList() {
    return (
        <main className="command-list">
            <h2>Alla kommandon</h2>

            <input
                type="search"
                placeholder="Sök efter kommando..."
                aria-label="Sök efter kommando"
            />

            {commands.map((command) => (
                <CommandCard
                    key={command.id}
                    command={command}
                />
            ))}
        </main>
    )
}

export default CommandList