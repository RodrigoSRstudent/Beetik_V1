import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/account/AuthContext.jsx';
import { homePathFor } from '../features/account/permissions.js';
import Button from '../components/ui/Button.jsx';

// Convierte la ubicación guardada en "state.from" en una ruta completa (con búsqueda y ancla).
const pathOf = (loc) => `${loc.pathname}${loc.search || ''}${loc.hash || ''}`;

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  // Si otra pantalla mandó aquí a la persona (por ejemplo, para agregar al carrito), trae:
  //   from    → a dónde regresar al terminar
  //   message → por qué se le pide iniciar sesión
  //   resume  → datos que la pantalla de destino puede recuperar (por ejemplo, las opciones elegidas)
  const { from, message, resume } = location.state || {};

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const user = await login(form);
      // Cada rol cae en su pantalla de inicio, salvo que viniera de otra página.
      const comesFromAuthPage = from && ['/ingresar', '/registro'].includes(from.pathname);
      const target = from && !comesFromAuthPage ? pathOf(from) : homePathFor(user);
      navigate(target, { replace: true, state: resume });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h1>Ingresar</h1>
      {message && <p className="notice" role="status">{message}</p>}
      <label className="field">
        <span>Correo</span>
        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label className="field">
        <span>Contraseña</span>
        <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      </label>
      {error && <p className="field__error" role="alert">{error}</p>}
      <Button type="submit" disabled={busy}>{busy ? 'Ingresando…' : 'Ingresar'}</Button>
      <p>¿No tienes cuenta? <Link to="/registro" state={location.state}>Regístrate</Link></p>
    </form>
  );
}
