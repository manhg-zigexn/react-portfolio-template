import { useState, useEffect } from 'react'

/**
 * Strips HTML tags from a string for plain-text comparison.
 * @param {string} html
 * @returns {string}
 */
export function stripHtml(html) {
    if (!html) return ''
    return html.replace(/<[^>]+>/g, '')
}

/**
 * Filters an array of ArticleItemDataWrapper objects by a search query.
 * Matches against title, tags (array), and description text (strips HTML).
 * Returns all items when query is empty.
 *
 * @param {ArticleItemDataWrapper[]} items
 * @param {string} query
 * @returns {ArticleItemDataWrapper[]}
 */
export function filterPortfolioItems(items, query) {
    const q = query.trim().toLowerCase()
    if (!q) return items

    return items.filter(item => {
        const title = (item.locales?.title || '').toLowerCase()
        const text = stripHtml(item.locales?.text || '').toLowerCase()
        const tags = (item.locales?.tags || []).map(t => t.toLowerCase())

        return (
            title.includes(q) ||
            text.includes(q) ||
            tags.some(tag => tag.includes(q))
        )
    })
}

/**
 * Debounces a value by the given delay in milliseconds.
 * @param {*} value
 * @param {number} delay
 * @returns {*}
 */
export function useDebounce(value, delay) {
    const [debounced, setDebounced] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay)
        return () => clearTimeout(timer)
    }, [value, delay])

    return debounced
}
