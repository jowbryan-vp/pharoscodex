export default function ProductLoading() {
  return (
    <div className="page-stack loading-shell" aria-label="Carregando conteúdo" aria-busy="true">
      <div>
        <div className="loading-line loading-line-small" />
        <div className="loading-line" />
      </div>
      <div className="loading-panel" />
    </div>
  )
}
