import Modal from './Modal.jsx';
import Button from './Button.jsx';

// Cuadro de confirmación para acciones que no se pueden deshacer.
// El foco inicial queda en "Cancelar" (la opción segura). Mientras "busy" es true no se puede cerrar.
export default function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel = 'Confirmar',
  busyLabel = 'Procesando…',
  busy = false,
  error,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal open={open} title={title} onClose={busy ? () => {} : onCancel}>
      {children}
      {error && <p className="field__error" role="alert">{error}</p>}
      <div className="modal__actions">
        <Button type="button" variant="secondary" data-autofocus onClick={onCancel} disabled={busy}>
          Cancelar
        </Button>
        <Button type="button" variant="danger" onClick={onConfirm} disabled={busy}>
          {busy ? busyLabel : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
