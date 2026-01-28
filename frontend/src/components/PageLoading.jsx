const SkeletonCard = () => (
  <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
    <div className="h-8 bg-gray-200 rounded w-3/4"></div>
  </div>
)

const SkeletonRow = () => (
  <div className="animate-pulse flex space-x-4">
    <div className="h-12 bg-gray-200 rounded flex-1"></div>
  </div>
)

const PageLoading = ({ title, variant = 'cards', count = 4 }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-pulse-text">{title}</h1>

      {variant === 'cards' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(count)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {variant === 'table' && (
        <div className="bg-pulse-surface rounded-lg shadow border border-pulse-border overflow-hidden">
          <div className="p-6 space-y-4">
            {[...Array(count)].map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        </div>
      )}

      {variant === 'list' && (
        <div className="bg-pulse-surface p-6 rounded-lg shadow border border-pulse-border">
          <div className="space-y-4">
            {[...Array(count)].map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PageLoading
