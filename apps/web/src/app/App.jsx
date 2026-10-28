import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from '../features/account/AuthContext.jsx';
import { CartProvider } from '../features/cart/CartContext.jsx';
import { router } from './router.jsx';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  );
}
