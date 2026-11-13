import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import { homePathFor } from './permissions.js';
import Spinner from '../../components/ui/Spinner.jsx';

// Exige sesión y, opcionalmente, un rol: <ProtectedRoute roles={['DESIGNER','ADMIN']} />
// - Sin sesión: manda a /ingresar y, al iniciar sesión, la persona regresa a esta misma pantalla.
// - Con sesión pero rol no permitido: la manda a la pantalla de inicio de su rol.
// La seguridad real está en el backend; esto solo evita mostrar pantallas que no corresponden.
export default function ProtectedRoute({ roles, message = 'Inicia sesión para continuar.' }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/ingresar" state={{ from: location, message }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homePathFor(user)} replace />;
  return <Outlet />;
}
