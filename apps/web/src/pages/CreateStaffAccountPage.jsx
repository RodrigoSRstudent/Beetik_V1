import { useState } from 'react';
import { createStaffAccount } from '../api/users.api.js';
import { ROLE_LABELS } from '../features/account/permissions.js';
import Button from '../components/ui/Button.jsx';

const EMPTY = { name: '', email: '', password: '', role: 'DESIGNER' };

// Pantalla solo para administradores (la ruta está protegida en router.jsx y la API vuelve a comprobarlo).
// Crea cuentas de personal: la persona recibe el correo y la contraseña inicial que escribas aquí.
export default function CreateStaffAccountPage() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [created, setCreated] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setCreated(null);
    try {
      const user = await createStaffAccount(form);
      setCreated(user);
      setForm(EMPTY);
    } catch (err) {
      setError(err.details?.map((d) => d.message).join(' ') || err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h1>Crear cuenta de personal</h1>
      <p>Para diseñadores y administradores. Los clientes se registran solos desde la página pública.</p>

      {created && (
        <p className="notice" role="status">
          Cuenta creada para {created.name} ({created.email}) con el rol {ROLE_LABELS[created.role] || created.role}.
          Entrégale la contraseña inicial por un canal privado.
        </p>
      )}

      <label className="field">
        <span>Nombre</span>
        <input required autoComplete="off" value={form.name} onChange={set('name')} />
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
      <Button type="submit" disabled={busy}>{busy ? 'Creando…' : 'Crear cuenta'}</Button>
    </form>
  );
}
