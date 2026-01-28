// Text color class for positive/negative change
export const getChangeColor = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return 'text-pulse-text-muted'
  return value >= 0 ? 'text-pulse-success' : 'text-pulse-danger'
}

// Background color class for positive/negative change
export const getChangeBgColor = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return 'bg-gray-50'
  return value >= 0 ? 'bg-pulse-success-light' : 'bg-pulse-danger-light'
}

// Severity badge colors for alerts
export const getSeverityColor = (severity: string): string => {
  const colors: Record<string, string> = {
    low: 'bg-pulse-severity-low-light text-pulse-severity-low',
    medium: 'bg-pulse-severity-medium-light text-pulse-severity-medium',
    high: 'bg-pulse-severity-high-light text-pulse-severity-high',
    critical: 'bg-pulse-severity-critical-light text-pulse-severity-critical'
  }
  return colors[severity] || colors.medium
}

// Category badge colors for news
export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    macro: 'bg-pulse-cat-macro-light text-pulse-cat-macro',
    technology: 'bg-pulse-cat-tech-light text-pulse-cat-tech',
    crypto: 'bg-pulse-cat-crypto-light text-pulse-cat-crypto',
    earnings: 'bg-pulse-cat-earnings-light text-pulse-cat-earnings',
    regulatory: 'bg-pulse-cat-regulatory-light text-pulse-cat-regulatory',
    market: 'bg-pulse-cat-market-light text-pulse-cat-market'
  }
  return colors[category] || colors.market
}
