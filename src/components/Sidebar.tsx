import { categories } from '../data/categories'
import './Sidebar.css'

interface SidebarProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    visibleLegacyCategories: string[];
}

function Sidebar({
    selectedCategory,
    onCategoryChange,
    visibleLegacyCategories
}: SidebarProps) {

    return (
        <aside className="sidebar">

            <nav aria-label="Kommandokategorier">

                <h2>Kategorier</h2>

                <ul>
                    {categories.map((category) => (
                        <li key={category}>
                            <button
                                type="button"
                                onClick={() =>
                                    onCategoryChange(category)
                                }
                                className={
                                    selectedCategory === category
                                        ? 'active'
                                        : ''
                                }
                                aria-pressed={
                                    selectedCategory === category
                                }
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>

                {visibleLegacyCategories.length > 0 && (
                    <>
                        <h2 className="legacy-category-heading">
                            Tidigare kategorier
                        </h2>

                        <ul>
                            {visibleLegacyCategories.map((category) => (
                                <li key={category}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onCategoryChange(category)
                                        }
                                        className={
                                            selectedCategory === category
                                                ? 'active'
                                                : ''
                                        }
                                        aria-pressed={
                                            selectedCategory === category
                                        }
                                    >
                                        {category}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

            </nav>

        </aside>
    )
}

export default Sidebar