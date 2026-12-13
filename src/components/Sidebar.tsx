import { categories } from '../data/categories'
import './Sidebar.css'

interface SidebarProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

function Sidebar({
    selectedCategory,
    onCategoryChange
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
                                onClick={() => onCategoryChange(category)}
                                className={selectedCategory === category ? 'active' : ''}
                                aria-pressed={selectedCategory === category}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>

            </nav>
        </aside>
    )
}

export default Sidebar