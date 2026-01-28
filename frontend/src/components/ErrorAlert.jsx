const ErrorAlert = ({ title, message }) => {
  return (
    <div>
      {title && <h1 className="text-3xl font-bold mb-6 text-pulse-text">{title}</h1>}
      <div className="bg-pulse-danger-light border border-pulse-danger text-pulse-danger p-4 rounded-lg">
        {message}
      </div>
    </div>
  )
}

export default ErrorAlert
