function Container({ children, className = '' }) {
  return (
    <div className={`max-w-contenu mx-auto px-5 sm:px-8 ${className}`.trim()}>
      {children}
    </div>
  )
}

export default Container
