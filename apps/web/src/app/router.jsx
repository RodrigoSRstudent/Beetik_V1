import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import ProtectedRoute from '../features/account/ProtectedRoute.jsx';
import ProductoNuevo from '../features/designer/ProductoNuevo.jsx';
import HomePage from '../pages/HomePage.jsx';
import CatalogPage from '../pages/CatalogPage.jsx';
import ProductPage from '../pages/ProductPage.jsx';
import CartPage from '../pages/CartPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import Placeholder from '../pages/Placeholder.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import CreateStaffAccountPage from '../pages/CreateStaffAccountPage.jsx';

// Mapa de rutas (F1.3). Cliente y diseñador comparten la misma app; el panel interno vive bajo /disenador.
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      // Rutas públicas: cualquiera puede ver el catálogo y las fichas de producto
      { path: '/', element: <HomePage /> },
      { path: '/catalogo', element: <CatalogPage /> },
      { path: '/producto/:id', element: <ProductPage /> },
      { path: '/carrito', element: <CartPage /> },
      { path: '/ingresar', element: <LoginPage /> },
      { path: '/registro', element: <RegisterPage /> },

      // Solo clientes con sesión iniciada
      {
        element: <ProtectedRoute roles={['CLIENT']} message="Inicia sesión para personalizar tu pieza con el asistente." />,
        children: [
          { path: '/personalizar/:productId', element: <Placeholder title="Asistente de personalización" tasks="F4.1 a F4.12, B3.x" /> },
        ],
      },
      {
        element: <ProtectedRoute roles={['CLIENT']} />,
        children: [
          { path: '/pedidos', element: <Placeholder title="Mis pedidos" tasks="F6.4, F6.5, B4.12" /> },
          { path: '/pedidos/:id', element: <Placeholder title="Detalle y seguimiento del pedido" tasks="F6.6 a F6.12, B8.15" /> },
        ],
      },

      // Panel interno del diseñador y el administrador (D1). Aquí irán añadir y retirar productos.
      {
        element: <ProtectedRoute roles={['DESIGNER', 'ADMIN']} />,
        children: [
          { path: '/disenador', element: <Placeholder title="Panel del diseñador" tasks="D1.2 a D1.14, B5.x, B6.x" /> },
          { path: '/disenador/solicitudes/:id', element: <Placeholder title="Detalle de solicitud" tasks="D1.5 a D1.14" /> },
          { path: '/disenador/productos/nuevo', element: <ProductoNuevo /> },
        ],
      },

      // Solo administradores: crear cuentas de personal (diseñadores y otros administradores)
      {
        element: <ProtectedRoute roles={['ADMIN']} />,
        children: [
          { path: '/admin/cuentas/nueva', element: <CreateStaffAccountPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);