import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/account/AuthContext.jsx';
import { useCart } from '../../features/cart/CartContext.jsx';
import { ROLE_LABELS, canBuy, canCreateStaffAccounts, canManageCatalog } from '../../features/account/permissions.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // El carrito es para visitantes y clientes; el personal de la empresa no compra.
  const showCart = !user || canBuy(user);

  const handleLogout = () => {
    logout();
    close();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          Plataforma 3D
        </Link>

        <button
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menú
        </button>

        <nav id="main-nav" className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Principal">
          <NavLink to="/catalogo" onClick={close}>Catálogo</NavLink>
          {showCart && <NavLink to="/carrito" onClick={close}>Carrito{count > 0 ? ` (${count})` : ''}</NavLink>}
          {canBuy(user) && <NavLink to="/pedidos" onClick={close}>Mis pedidos</NavLink>}
          {canManageCatalog(user) && (
            <>
              <NavLink to="/disenador" end onClick={close}>Panel interno</NavLink>
              <NavLink to="/disenador/productos/nuevo" onClick={close}>Agregar producto</NavLink>
            </>
          )}
          {canCreateStaffAccounts(user) && <NavLink to="/admin/cuentas/nueva" onClick={close}>Crear cuentas</NavLink>}
          {user ? (
            <button className="navbar__link-button" onClick={handleLogout}>
              Cerrar sesión ({user.name} · {ROLE_LABELS[user.role] || user.role})
            </button>
          ) : (
            <NavLink to="/ingresar" onClick={close}>Ingresar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}