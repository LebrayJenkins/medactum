export function loadFromStorage<T>(
    key: string,
    fallback: T
): T {
    try {
        const storedValue = localStorage.getItem(key)

        if (storedValue === null) {
            return fallback
        }

        return JSON.parse(storedValue) as T

    } catch (error) {
        console.error('Failed to load from localStorage:', error)
        return fallback
    }
}

export function saveToStorage<T>(
    key: string,
    value: T
): void {
    try {
        localStorage.setItem(key, JSON.stringify(value))

    } catch (error) {
        console.error('Failed to save to localStorage:', error)
    }
}