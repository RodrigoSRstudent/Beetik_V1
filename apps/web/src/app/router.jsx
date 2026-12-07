import { Navigate, createBrowserRouter } from 'react-router-dom';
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
import AdminPanelPage from '../pages/AdminPanelPage.jsx';

// Mapa de rutas (F1.3). Cliente y personal comparten la misma app.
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

      // Personal de la empresa (diseñador y administrador): trabajo con el catálogo y las solicitudes (D1)
      {
        element: <ProtectedRoute roles={['DESIGNER', 'ADMIN']} />,
        children: [
          { path: '/disenador/solicitudes/:id', element: <Placeholder title="Detalle de solicitud" tasks="D1.5 a D1.14" /> },
          { path: '/disenador/productos/nuevo', element: <ProductoNuevo /> },
        ],
      },
      // El antiguo "Panel del diseñador" ya no existe: el Panel interno ahora es solo del administrador (/admin)
      { path: '/disenador', element: <Navigate to="/" replace /> },

      // Solo administradores: Panel interno (usuarios, crear y eliminar cuentas)
      {
        element: <ProtectedRoute roles={['ADMIN']} />,
        children: [
          { path: '/admin', element: <AdminPanelPage /> },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);