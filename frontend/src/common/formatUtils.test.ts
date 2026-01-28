import { describe, it, expect } from 'vitest'
import { formatCurrency, formatPercentage, formatVolume, formatTimestamp } from './formatUtils'

describe('formatCurrency', () => {
  it('formats positive numbers as USD currency', () => {
    expect(formatCurrency(1234.56)).toBe('$1,234.56')
  })

  it('formats negative numbers as USD currency', () => {
    expect(formatCurrency(-1234.56)).toBe('-$1,234.56')
  })

  it('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0.00')
  })

  it('returns $0.00 for null', () => {
    expect(formatCurrency(null)).toBe('$0.00')
  })

  it('returns $0.00 for undefined', () => {
    expect(formatCurrency(undefined)).toBe('$0.00')
  })

  it('formats large numbers with commas', () => {
    expect(formatCurrency(1000000)).toBe('$1,000,000.00')
  })

  it('rounds to 2 decimal places', () => {
    expect(formatCurrency(123.456)).toBe('$123.46')
  })
})

describe('formatPercentage', () => {
  it('formats positive numbers with + sign', () => {
    expect(formatPercentage(5.25)).toBe('+5.25%')
  })

  it('formats negative numbers with - sign', () => {
    expect(formatPercentage(-3.14)).toBe('-3.14%')
  })

  it('formats zero without sign', () => {
    expect(formatPercentage(0)).toBe('0.00%')
  })

  it('returns 0.00% for null', () => {
    expect(formatPercentage(null)).toBe('0.00%')
  })

  it('returns 0.00% for undefined', () => {
    expect(formatPercentage(undefined)).toBe('0.00%')
  })

  it('rounds to 2 decimal places', () => {
    expect(formatPercentage(1.999)).toBe('+2.00%')
  })
})

describe('formatVolume', () => {
  it('formats billions with B suffix', () => {
    expect(formatVolume(1500000000)).toBe('1.50B')
  })

  it('formats millions with M suffix', () => {
    expect(formatVolume(2500000)).toBe('2.50M')
  })

  it('formats thousands with K suffix', () => {
    expect(formatVolume(5000)).toBe('5.00K')
  })

  it('formats small numbers without suffix', () => {
    expect(formatVolume(500)).toBe('500')
  })

  it('returns 0 for null', () => {
    expect(formatVolume(null)).toBe('0')
  })

  it('returns 0 for undefined', () => {
    expect(formatVolume(undefined)).toBe('0')
  })

  it('handles exact threshold values', () => {
    expect(formatVolume(1000)).toBe('1.00K')
    expect(formatVolume(1000000)).toBe('1.00M')
    expect(formatVolume(1000000000)).toBe('1.00B')
  })
})

describe('formatTimestamp', () => {
  it('formats recent timestamps as minutes ago', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000)
    expect(formatTimestamp(fiveMinutesAgo)).toBe('5m ago')
  })

  it('formats timestamps within a day as hours ago', () => {
    const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000)
    expect(formatTimestamp(threeHoursAgo)).toBe('3h ago')
  })

  it('formats older timestamps as date', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    const result = formatTimestamp(twoDaysAgo)
    // Should be a date string, not "Xh ago"
    expect(result).not.toContain('ago')
  })

  it('accepts string timestamps', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()
    expect(formatTimestamp(fiveMinutesAgo)).toBe('5m ago')
  })

  it('handles 0 minutes as 0m ago', () => {
    const now = new Date()
    expect(formatTimestamp(now)).toBe('0m ago')
  })
})
