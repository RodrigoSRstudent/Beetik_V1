import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Spinner from '../../components/ui/Spinner.jsx';

// Exige sesión y, opcionalmente, un rol: <ProtectedRoute roles={['DESIGNER','ADMIN']} />
// La seguridad real está en el backend; esto solo evita mostrar pantallas que no corresponden.
export default function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/ingresar" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
