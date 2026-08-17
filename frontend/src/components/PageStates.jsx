export function LoadingState({ label = "Carregando dados..." }) {
  return (
    <div className="state-block" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-block state-block--error" role="alert">
      <p className="state-block__title">Não foi possível carregar os dados</p>
      <p className="state-block__detail">{message}</p>
      {onRetry && (
        <button className="btn btn--outline" onClick={onRetry} type="button">
          Tentar novamente
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, description }) {
  return (
    <div className="state-block" data-testid="empty-state">
      <p className="state-block__title">{title}</p>
      {description && <p className="state-block__detail">{description}</p>}
    </div>
  );
}
