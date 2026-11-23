import { useState } from 'react';
import { createStaffAccount } from '../../api/users.api.js';
import { ROLE_LABELS } from '../account/permissions.js';
import Button from '../../components/ui/Button.jsx';

const EMPTY = { name: '', email: '', password: '', role: 'DESIGNER' };

// Formulario para crear cuentas de personal (diseñador o administrador). Va dentro de un modal
// en el Panel interno. Al crear la cuenta avisa con onCreated(user) y el panel cierra el modal.
// La API vuelve a comprobar que quien lo envía sea ADMIN.
export default function CreateStaffAccountForm({ onCreated, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await createStaffAccount(form);
      onCreated(user);
    } catch (err) {
      setError(err.details?.map((d) => d.message).join(' ') || err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <p>Para diseñadores y administradores. Los clientes se registran solos desde la página pública.</p>

      <label className="field">
        <span>Nombre</span>
        <input required data-autofocus autoComplete="off" value={form.name} onChange={set('name')} />
      </label>
      <label className="field">
        <span>Correo</span>
        <input type="email" required autoComplete="off" value={form.email} onChange={set('email')} />
      </label>
      <label className="field">
        <span>Contraseña inicial (mínimo 8 caracteres)</span>
        <input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} />
      </label>
      <label className="field">
        <span>Rol</span>
        <select value={form.role} onChange={set('role')}>
          <option value="DESIGNER">{ROLE_LABELS.DESIGNER}</option>
          <option value="ADMIN">{ROLE_LABELS.ADMIN}</option>
        </select>
      </label>

      {error && <p className="field__error" role="alert">{error}</p>}

      <div className="modal__actions">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={busy}>Cancelar</Button>
        <Button type="submit" disabled={busy}>{busy ? 'Creando…' : 'Crear cuenta'}</Button>
      </div>
    </form>
  );
}
