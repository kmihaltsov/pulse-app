// Currency formatting
export const formatCurrency = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '$0.00'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}

// Percentage formatting with +/- sign
export const formatPercentage = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '0.00%'
  return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`
}

// Volume formatting (K, M, B suffixes)
export const formatVolume = (value: number | undefined | null): string => {
  if (value === undefined || value === null) return '0'
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(2)}B`
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(2)}M`
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(2)}K`
  }
  return value.toFixed(0)
}

// Relative timestamp formatting
export const formatTimestamp = (timestamp: string | Date): string => {
  const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return date.toLocaleDateString()
}
