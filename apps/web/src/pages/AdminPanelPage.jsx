import { useState } from 'react';
import { listUsers, deleteUser } from '../api/users.api.js';
import { useAsync } from '../utils/useAsync.js';
import { useAuth } from '../features/account/AuthContext.jsx';
import { ROLE_LABELS } from '../features/account/permissions.js';
import CreateStaffAccountForm from '../features/admin/CreateStaffAccountForm.jsx';
import Button from '../components/ui/Button.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';
import Modal from '../components/ui/Modal.jsx';
import Spinner from '../components/ui/Spinner.jsx';

// Panel interno (solo ADMIN; la ruta está protegida en router.jsx y la API vuelve a comprobarlo).
// Muestra las cuentas, permite crear cuentas de personal en un modal y eliminar cuentas con confirmación.
export default function AdminPanelPage() {
  const { user: me } = useAuth();
  const { data: users, loading, error, reload } = useAsync(listUsers, []);
  const [creating, setCreating] = useState(false);
  const [toDelete, setToDelete] = useState(null); // la cuenta que se está por eliminar
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [notice, setNotice] = useState(null);

  const openCreate = () => {
    setNotice(null);
    setCreating(true);
  };

  const handleCreated = (created) => {
    setCreating(false);
    setNotice(
      `Cuenta creada para ${created.name} (${created.email}) con el rol ${ROLE_LABELS[created.role] || created.role}. ` +
        'Entrégale la contraseña inicial por un canal privado.',
    );
    reload();
  };

  const askDelete = (user) => {
    setNotice(null);
    setDeleteError(null);
    setToDelete(user);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteUser(toDelete.id);
      setNotice(`Se eliminó la cuenta de ${toDelete.name} (${toDelete.email}).`);
      setToDelete(null);
      reload();
    } catch (err) {
      // El servidor explica el motivo (cuenta propia, último administrador, cuenta con actividad…)
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel__header">
        <h1>Panel interno</h1>
        <Button onClick={openCreate}>Crear cuenta</Button>
      </div>

      {notice && <p className="notice" role="status">{notice}</p>}

      <h2>Usuarios{users ? ` (${users.length})` : ''}</h2>

      {loading && !users && <Spinner label="Cargando usuarios…" />}
      {error && <ErrorMessage error={error} onRetry={reload} />}

      {users && (
        <div className="table-wrap">
          <table className="table">
            <caption className="visually-hidden">Usuarios registrados</caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                <th scope="col">Rol</th>
                <th scope="col"><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className={`badge badge--${u.role.toLowerCase()}`}>{ROLE_LABELS[u.role] || u.role}</span></td>
                  <td className="table__actions">
                    {u.id === me?.id ? (
                      <span className="table__self">Tu cuenta</span>
                    ) : (
                      <Button variant="secondary" onClick={() => askDelete(u)} aria-label={`Eliminar la cuenta de ${u.name}`}>
                        Eliminar
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={creating} title="Crear cuenta de personal" onClose={() => setCreating(false)}>
        <CreateStaffAccountForm onCreated={handleCreated} onCancel={() => setCreating(false)} />
      </Modal>

      <ConfirmDialog
        open={toDelete !== null}
        title="Eliminar cuenta"
        confirmLabel="Eliminar"
        busyLabel="Eliminando…"
        busy={deleting}
        error={deleteError}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      >
        {toDelete && (
          <p>
            ¿Eliminar la cuenta de <strong>{toDelete.name}</strong> ({toDelete.email})? Esta acción no se puede deshacer.
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
