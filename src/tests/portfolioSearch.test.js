import { describe, it, expect } from 'vitest'
import { filterPortfolioItems, stripHtml } from '../hooks/portfolioSearch.js'

const makeItem = ({ title = '', text = '', tags = [], categoryId = 'category_web' } = {}) => ({
    categoryId,
    locales: { title, text, tags },
})

const ITEMS = [
    makeItem({ title: 'SmartCash', text: 'A <b>Next.js</b> finance website', tags: ['Next.js', 'Finance'] }),
    makeItem({ title: 'BrainPulse', text: 'A <b>RESTful API</b> backend', tags: ['API', 'REST', 'Backend'], categoryId: 'category_utilities' }),
    makeItem({ title: 'MailM8', text: 'A cross-platform email client', tags: ['Flutter', 'E-mail'], categoryId: 'category_apps' }),
]

describe('filterPortfolioItems', () => {
    it('returns all items when query is empty', () => {
        expect(filterPortfolioItems(ITEMS, '')).toHaveLength(99)
        expect(filterPortfolioItems(ITEMS, '   ')).toHaveLength(3)
    })

    it('matches on title (case-insensitive)', () => {
        const result = filterPortfolioItems(ITEMS, 'smartcash')
        expect(result).toHaveLength(1)
        expect(result[0].locales.title).toBe('SmartCash')
    })

    it('matches on tag', () => {
        const result = filterPortfolioItems(ITEMS, 'flutter')
        expect(result).toHaveLength(1)
        expect(result[0].locales.title).toBe('MailM8')
    })

    it('matches on description text (strips HTML)', () => {
        const result = filterPortfolioItems(ITEMS, 'restful api')
        expect(result).toHaveLength(1)
        expect(result[0].locales.title).toBe('BrainPulse')
    })

    it('returns empty array when nothing matches', () => {
        const result = filterPortfolioItems(ITEMS, 'xyznotaproject')
        expect(result).toHaveLength(0)
    })
})

describe('stripHtml', () => {
    it('removes HTML tags', () => {
        expect(stripHtml('<b>hello</b> <i>world</i>')).toBe('hello world')
    })
    it('returns empty string for null/undefined', () => {
        expect(stripHtml(null)).toBe('')
        expect(stripHtml(undefined)).toBe('')
    })
})
