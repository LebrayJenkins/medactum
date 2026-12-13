import './Header.css'

interface HeaderProps {
    isRpMode: boolean;
    onToggleRpMode: () => void;
}

function Header({
    isRpMode,
    onToggleRpMode
}: HeaderProps) {

    return (
        <header className="app-header">

            <div className="header-brand">

                <h1>MedCommands RP</h1>

                <p>Kommandobank för sjukvårdsrollspel</p>

            </div>

            <button
                type="button"
                className={`rp-mode-button ${isRpMode ? 'active' : ''}`}
                onClick={onToggleRpMode}
                aria-label="RP-läge"
                aria-pressed={isRpMode}
            >

                <span
                    className="rp-mode-indicator"
                    aria-hidden="true"
                />

                RP-läge: {isRpMode ? 'På' : 'Av'}

            </button>

        </header>
    )
}

export default Header