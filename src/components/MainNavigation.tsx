import './MainNavigation.css'

export type Section =
    | "commands"
    | "care-guides"
    | "medications"
    | "psychology"

interface MainNavigationProps {
    activeSection: Section;
    onSectionChange: (section: Section) => void;
}

const sections: { id: Section; label: string }[] = [
    { id: "commands", label: "Kommandon" },
    { id: "care-guides", label: "Vårdguider" },
    { id: "medications", label: "Läkemedel" },
    { id: "psychology", label: "Psykologi" }
]

function MainNavigation({
    activeSection,
    onSectionChange
}: MainNavigationProps) {

    return (
        <nav
            className="main-navigation"
            aria-label="Huvudnavigation"
        >
            {sections.map((section) => (
                <button
                    key={section.id}
                    type="button"
                    className={
                        activeSection === section.id
                            ? "active"
                            : ""
                    }
                    onClick={() => onSectionChange(section.id)}
                    aria-current={
                        activeSection === section.id
                            ? "page"
                            : undefined
                    }
                >
                    {section.label}
                </button>
            ))}
        </nav>
    )
}

export default MainNavigation