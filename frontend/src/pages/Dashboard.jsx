import { useEffect, useState } from 'react'
import { getDashboard, getPortfolio } from '../services/api'
import PageLoading from '../components/PageLoading'
import ErrorAlert from '../components/ErrorAlert'
import { formatCurrency, formatPercentage, formatTimestamp } from '../common/formatUtils'
import { getChangeColor, getSeverityColor, getCategoryColor } from '../common/colorUtils'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [portfolioData, setPortfolioData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [dashboardResponse, portfolioResponse] = await Promise.all([
          getDashboard(), getPortfolio()
        ])
        setDashboardData(dashboardResponse.data.data)
        setPortfolioData(portfolioResponse.data.data)
      } catch (err) {
        setError('Failed to load dashboard data. Please try again later.')
        console.error('Error fetching dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return <PageLoading title="Dashboard" variant="cards" count={4} />
  }

  if (error) {
    return <ErrorAlert title="Dashboard" message={error} />
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-pulse-text">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Summary Card */}
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border">
          <h2 className="text-xl font-semibold mb-4 text-pulse-text">Portfolio Summary</h2>
          {portfolioData && (
            <div>
              <div className="mb-2">
                <span className="text-pulse-text-muted text-sm">Total Value</span>
                <div className="text-3xl font-bold text-pulse-text">
                  {formatCurrency(portfolioData.totalValue)}
                </div>
              </div>
              <div className={`text-lg font-semibold ${getChangeColor(portfolioData.totalChangePercent || 0)}`}>
                {formatCurrency(portfolioData.totalChange)} ({formatPercentage(portfolioData.totalChangePercent)})
              </div>
            </div>
          )}
        </div>

        {/* Top Gainers */}
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border">
          <h2 className="text-xl font-semibold mb-4 text-pulse-text">Top Gainers</h2>
          <div className="space-y-3">
            {dashboardData?.topGainers?.slice(0, 3).map((asset, index) => (
              <div key={index} className="flex justify-between items-center border-b border-pulse-border pb-2 last:border-b-0">
                <div>
                  <div className="font-semibold text-pulse-text">{asset.symbol}</div>
                  <div className="text-sm text-pulse-text-muted">{asset.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-pulse-text">{formatCurrency(asset.currentPrice)}</div>
                  <div className={`text-sm font-semibold ${getChangeColor(asset.changePercent)}`}>
                    {formatPercentage(asset.changePercent)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Alerts Summary */}
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border">
          <h2 className="text-xl font-semibold mb-4 text-pulse-text">Active Alerts</h2>
          <div className="space-y-3">
            {dashboardData?.activeAlerts?.slice(0, 5).map((alert, index) => (
              <div key={index} className="border-b border-pulse-border pb-2 last:border-b-0">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getSeverityColor(alert.severity)}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                  <span className="text-xs text-pulse-text-muted">{formatTimestamp(alert.timestamp)}</span>
                </div>
                <div className="text-sm text-pulse-text">{alert.message}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border">
          <h2 className="text-xl font-semibold mb-4 text-pulse-text">Top Losers</h2>
          <div className="space-y-3">
            {dashboardData?.topLosers?.slice(0, 3).map((asset, index) => (
              <div key={index} className="flex justify-between items-center border-b border-pulse-border pb-2 last:border-b-0">
                <div>
                  <div className="font-semibold text-pulse-text">{asset.symbol}</div>
                  <div className="text-sm text-pulse-text-muted">{asset.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-pulse-text">{formatCurrency(asset.currentPrice)}</div>
                  <div className={`text-sm font-semibold ${getChangeColor(asset.changePercent)}`}>
                    {formatPercentage(asset.changePercent)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent News Feed */}
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-pulse-text">Recent News</h2>
          <div className="space-y-4">
            {dashboardData?.recentNews?.slice(0, 5).map((news, index) => (
              <div key={index} className="border-b border-pulse-border pb-3 last:border-b-0">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-pulse-text flex-1">{news.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ml-2 font-medium ${getCategoryColor(news.category)}`}>
                    {news.category}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm text-pulse-text-muted">
                  <span>{news.source}</span>
                  <span>{formatTimestamp(news.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
