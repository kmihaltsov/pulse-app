import { describe, it, expect } from 'vitest'
import { getChangeColor, getChangeBgColor, getSeverityColor, getCategoryColor } from './colorUtils'

describe('getChangeColor', () => {
  it('returns success color for positive values', () => {
    expect(getChangeColor(5)).toBe('text-pulse-success')
  })

  it('returns success color for zero', () => {
    expect(getChangeColor(0)).toBe('text-pulse-success')
  })

  it('returns danger color for negative values', () => {
    expect(getChangeColor(-5)).toBe('text-pulse-danger')
  })

  it('returns muted color for null', () => {
    expect(getChangeColor(null)).toBe('text-pulse-text-muted')
  })

  it('returns muted color for undefined', () => {
    expect(getChangeColor(undefined)).toBe('text-pulse-text-muted')
  })
})

describe('getChangeBgColor', () => {
  it('returns success-light bg for positive values', () => {
    expect(getChangeBgColor(10)).toBe('bg-pulse-success-light')
  })

  it('returns success-light bg for zero', () => {
    expect(getChangeBgColor(0)).toBe('bg-pulse-success-light')
  })

  it('returns danger-light bg for negative values', () => {
    expect(getChangeBgColor(-10)).toBe('bg-pulse-danger-light')
  })

  it('returns gray bg for null', () => {
    expect(getChangeBgColor(null)).toBe('bg-gray-50')
  })

  it('returns gray bg for undefined', () => {
    expect(getChangeBgColor(undefined)).toBe('bg-gray-50')
  })
})

describe('getSeverityColor', () => {
  it('returns low severity colors', () => {
    expect(getSeverityColor('low')).toBe('bg-pulse-severity-low-light text-pulse-severity-low')
  })

  it('returns medium severity colors', () => {
    expect(getSeverityColor('medium')).toBe('bg-pulse-severity-medium-light text-pulse-severity-medium')
  })

  it('returns high severity colors', () => {
    expect(getSeverityColor('high')).toBe('bg-pulse-severity-high-light text-pulse-severity-high')
  })

  it('returns critical severity colors', () => {
    expect(getSeverityColor('critical')).toBe('bg-pulse-severity-critical-light text-pulse-severity-critical')
  })

  it('defaults to medium for unknown severity', () => {
    expect(getSeverityColor('unknown')).toBe('bg-pulse-severity-medium-light text-pulse-severity-medium')
  })

  it('defaults to medium for empty string', () => {
    expect(getSeverityColor('')).toBe('bg-pulse-severity-medium-light text-pulse-severity-medium')
  })
})

describe('getCategoryColor', () => {
  it('returns macro category colors', () => {
    expect(getCategoryColor('macro')).toBe('bg-pulse-cat-macro-light text-pulse-cat-macro')
  })

  it('returns technology category colors', () => {
    expect(getCategoryColor('technology')).toBe('bg-pulse-cat-tech-light text-pulse-cat-tech')
  })

  it('returns crypto category colors', () => {
    expect(getCategoryColor('crypto')).toBe('bg-pulse-cat-crypto-light text-pulse-cat-crypto')
  })

  it('returns earnings category colors', () => {
    expect(getCategoryColor('earnings')).toBe('bg-pulse-cat-earnings-light text-pulse-cat-earnings')
  })

  it('returns regulatory category colors', () => {
    expect(getCategoryColor('regulatory')).toBe('bg-pulse-cat-regulatory-light text-pulse-cat-regulatory')
  })

  it('returns market category colors', () => {
    expect(getCategoryColor('market')).toBe('bg-pulse-cat-market-light text-pulse-cat-market')
  })

  it('defaults to market for unknown category', () => {
    expect(getCategoryColor('unknown')).toBe('bg-pulse-cat-market-light text-pulse-cat-market')
  })

  it('defaults to market for empty string', () => {
    expect(getCategoryColor('')).toBe('bg-pulse-cat-market-light text-pulse-cat-market')
  })
})
