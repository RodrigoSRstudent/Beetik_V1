import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/account/AuthContext.jsx';
import { homePathFor } from '../features/account/permissions.js';
import Button from '../components/ui/Button.jsx';

// Convierte la ubicación guardada en "state.from" en una ruta completa (con búsqueda y ancla).
const pathOf = (loc) => `${loc.pathname}${loc.search || ''}${loc.hash || ''}`;

// Registro PÚBLICO: solo crea cuentas de cliente. El rol no se elige aquí y el servidor lo fija en CLIENT.
// Las cuentas de personal (diseñador, administrador) las crea un administrador desde /admin/cuentas/nueva.
export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // Si otra pantalla mandó aquí a la persona, regresa a donde estaba al terminar (igual que el login).
  const { from, message, resume } = location.state || {};

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await register(form);
      const comesFromAuthPage = from && ['/ingresar', '/registro'].includes(from.pathname);
      navigate(from && !comesFromAuthPage ? pathOf(from) : homePathFor(user), { replace: true, state: resume });
    } catch (err) {
      setError(err.details?.map((d) => d.message).join(' ') || err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h1>Crear cuenta de cliente</h1>
      {message && <p className="notice" role="status">{message}</p>}
      <p>Las cuentas del personal de la empresa las crea un administrador.</p>
      <label className="field">
        <span>Nombre</span>
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label className="field">
        <span>Correo</span>
        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label className="field">
        <span>Contraseña (mínimo 8 caracteres)</span>
        <input type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      </label>
      {error && <p className="field__error" role="alert">{error}</p>}
      <Button type="submit" disabled={busy}>{busy ? 'Creando…' : 'Crear cuenta'}</Button>
      <p>¿Ya tienes cuenta? <Link to="/ingresar" state={location.state}>Ingresa</Link></p>
    </form>
  );
}
