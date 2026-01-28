import { useEffect, useState } from 'react'
import { getStocks, getCrypto } from '../services/api'
import PageLoading from '../components/PageLoading'
import ErrorAlert from '../components/ErrorAlert'
import { formatCurrency, formatPercentage, formatVolume } from '../common/formatUtils'
import { getChangeColor, getChangeBgColor } from '../common/colorUtils'

const SortIcon = ({ column, sortColumn, sortDirection }) => {
  if (column !== sortColumn) {
    return (
      <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    )
  }
  return sortDirection === 'asc' ? (
    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  ) : (
    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

const Assets = () => {
  const [stocks, setStocks] = useState([])
  const [crypto, setCrypto] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // 'all', 'stocks', 'crypto'
  const [sortColumn, setSortColumn] = useState(null) // 'currentPrice', 'changePercent', 'volume'
  const [sortDirection, setSortDirection] = useState('desc')

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [stocksResponse, cryptoResponse] = await Promise.all([
          getStocks(),
          getCrypto()
        ])
        setStocks(stocksResponse.data)
        setCrypto(cryptoResponse.data)
      } catch (err) {
        setError('Failed to load assets data. Please try again later.')
        console.error('Error fetching assets:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Handle column sort
  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('desc')
    }
  }

  // Combine, filter, and sort assets
  const getFilteredAndSortedAssets = () => {
    const stockAssets = stocks.map(s => ({ ...s, type: 'Stock' }))
    const cryptoAssets = crypto.map(c => ({ ...c, type: 'Crypto' }))

    let filtered
    if (filter === 'stocks') filtered = stockAssets
    else if (filter === 'crypto') filtered = cryptoAssets
    else filtered = [...stockAssets, ...cryptoAssets]

    if (!sortColumn) return filtered

    return [...filtered].sort((a, b) => {
      const aVal = a[sortColumn] ?? 0
      const bVal = b[sortColumn] ?? 0
      const modifier = sortDirection === 'asc' ? 1 : -1
      return (aVal - bVal) * modifier
    })
  }

  const assets = getFilteredAndSortedAssets()

  if (loading) {
    return <PageLoading title="Assets" variant="table" count={5} />
  }

  if (error) {
    return <ErrorAlert title="Assets" message={error} />
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pulse-text">Assets</h1>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-pulse-primary text-white'
                : 'bg-pulse-surface text-pulse-text hover:bg-gray-100 border border-pulse-border'
            }`}
          >
            All Assets
          </button>
          <button
            onClick={() => setFilter('stocks')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'stocks'
                ? 'bg-pulse-primary text-white'
                : 'bg-pulse-surface text-pulse-text hover:bg-gray-100 border border-pulse-border'
            }`}
          >
            Stocks Only
          </button>
          <button
            onClick={() => setFilter('crypto')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'crypto'
                ? 'bg-pulse-primary text-white'
                : 'bg-pulse-surface text-pulse-text hover:bg-gray-100 border border-pulse-border'
            }`}
          >
            Crypto Only
          </button>
        </div>
      </div>

      {/* Assets Table */}
      <div className="bg-pulse-surface rounded-lg shadow border border-pulse-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-pulse-border">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-pulse-text-muted uppercase tracking-wider">
                  Asset
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-pulse-text-muted uppercase tracking-wider">
                  Type
                </th>
                <th
                  onClick={() => handleSort('currentPrice')}
                  className="px-6 py-3 text-right text-xs font-medium text-pulse-text-muted uppercase tracking-wider cursor-pointer hover:text-pulse-text select-none"
                >
                  <div className="flex items-center justify-end">
                    Price
                    <SortIcon column="currentPrice" sortColumn={sortColumn} sortDirection={sortDirection} />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('changePercent')}
                  className="px-6 py-3 text-right text-xs font-medium text-pulse-text-muted uppercase tracking-wider cursor-pointer hover:text-pulse-text select-none"
                >
                  <div className="flex items-center justify-end">
                    Change
                    <SortIcon column="changePercent" sortColumn={sortColumn} sortDirection={sortDirection} />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('volume')}
                  className="px-6 py-3 text-right text-xs font-medium text-pulse-text-muted uppercase tracking-wider cursor-pointer hover:text-pulse-text select-none"
                >
                  <div className="flex items-center justify-end">
                    Volume
                    <SortIcon column="volume" sortColumn={sortColumn} sortDirection={sortDirection} />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-pulse-surface divide-y divide-pulse-border">
              {assets.map((asset, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-bold text-pulse-text">{asset.symbol}</div>
                        <div className="text-sm text-pulse-text-muted">{asset.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      asset.type === 'Stock'
                        ? 'bg-pulse-stock-light text-pulse-stock'
                        : 'bg-pulse-crypto-light text-pulse-crypto'
                    }`}>
                      {asset.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-pulse-text">
                    {formatCurrency(asset.currentPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-semibold ${getChangeBgColor(asset.changePercent)} ${getChangeColor(asset.changePercent)}`}>
                      {formatPercentage(asset.changePercent)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-pulse-text-muted">
                    {formatVolume(asset.volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {assets.length === 0 && (
          <div className="text-center py-12 text-pulse-text-muted">
            No assets found
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-pulse-surface p-4 rounded-lg shadow border border-pulse-border">
          <div className="text-sm text-pulse-text-muted">Total Assets</div>
          <div className="text-2xl font-bold text-pulse-text">{assets.length}</div>
        </div>
        <div className="bg-pulse-surface p-4 rounded-lg shadow border border-pulse-border">
          <div className="text-sm text-pulse-text-muted">Stocks</div>
          <div className="text-2xl font-bold text-pulse-stock">{stocks.length}</div>
        </div>
        <div className="bg-pulse-surface p-4 rounded-lg shadow border border-pulse-border">
          <div className="text-sm text-pulse-text-muted">Cryptocurrencies</div>
          <div className="text-2xl font-bold text-pulse-crypto">{crypto.length}</div>
        </div>
      </div>
    </div>
  )
}

export default Assets
