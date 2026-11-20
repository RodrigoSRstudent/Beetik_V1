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

// Mapa de rutas (F1.3). Cliente y diseñador comparten la misma app; el panel interno vive bajo /disenador.
export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/catalogo', element: <CatalogPage /> },
      { path: '/producto/:id', element: <ProductPage /> },
      { path: '/carrito', element: <CartPage /> },
      { path: '/personalizar/:productId', element: <Placeholder title="Asistente de personalización" tasks="F4.1 a F4.12, B3.x" /> },
      { path: '/ingresar', element: <LoginPage /> },
      { path: '/registro', element: <RegisterPage /> },

      // Rutas del cliente autenticado (F6)
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/pedidos', element: <Placeholder title="Mis pedidos" tasks="F6.4, F6.5, B4.12" /> },
          { path: '/pedidos/:id', element: <Placeholder title="Detalle y seguimiento del pedido" tasks="F6.6 a F6.12, B8.15" /> },
        ],
      },

      // Panel interno del diseñador (D1)
      {
        element: <ProtectedRoute roles={['DESIGNER', 'ADMIN']} />,
        children: [
          { path: '/disenador', element: <Placeholder title="Panel del diseñador" tasks="D1.2 a D1.14, B5.x, B6.x" /> },
          { path: '/disenador/solicitudes/:id', element: <Placeholder title="Detalle de solicitud" tasks="D1.15 a D1.20, B7.x" /> },
          { path: '/disenador/productos/nuevo', element: <ProductoNuevo /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);