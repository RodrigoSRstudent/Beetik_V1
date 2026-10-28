import Button from './Button.jsx';

export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p>{error?.message || 'No pudimos cargar la información.'}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Intentar de nuevo
        </Button>
      )}
    </div>
  );
}
