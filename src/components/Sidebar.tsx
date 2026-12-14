import { categories } from '../data/categories'
import type { Command } from '../types/command'
import './Sidebar.css'

interface SidebarProps {
    selectedCategory: string
    onCategoryChange: (category: string) => void
    visibleLegacyCategories: string[]
    commands: Command[]
    favoriteIds: string[]
}

function Sidebar({
    selectedCategory,
    onCategoryChange,
    visibleLegacyCategories,
    commands,
    favoriteIds
}: SidebarProps) {

    function getCategoryCount(category: string): number {

        if (category === "Alla kommandon") {
            return commands.length
        }

        if (category === "Favoriter") {
            return commands.filter((command) =>
                favoriteIds.includes(command.id)
            ).length
        }

        return commands.filter((command) =>
            command.category === category
        ).length
    }

    function renderCategory(category: string) {

        const count = getCategoryCount(category)
        const isActive = selectedCategory === category

        return (
            <button
                key={category}
                type="button"
                className={`category-button ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
                aria-label={`${category}, ${count} kommandon`}
                onClick={() => onCategoryChange(category)}
            >
                <span>{category}</span>

                <span className="category-count">
                    {count}
                </span>
            </button>
        )
    }

    return (
        <aside className="sidebar">

            <h2>Kategorier</h2>

            <nav aria-label="Kommandokategorier">

                {categories.map(renderCategory)}

                {visibleLegacyCategories.length > 0 && (
                    <>
                        <h3 className="legacy-category-heading">
                            Tidigare kategorier
                        </h3>

                        {visibleLegacyCategories.map(renderCategory)}
                    </>
                )}

            </nav>

        </aside>
    )
}

export default Sidebar