import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../features/account/AuthContext.jsx';
import { useCart } from '../../features/cart/CartContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const esStaff = user && (user.role === 'DESIGNER' || user.role === 'ADMIN');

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
          <NavLink to="/carrito" onClick={close}>Carrito{count > 0 ? ` (${count})` : ''}</NavLink>
          {user && <NavLink to="/pedidos" onClick={close}>Mis pedidos</NavLink>}
          {esStaff && (
            <>
              <NavLink to="/disenador" end onClick={close}>Panel del diseñador</NavLink>
              <NavLink to="/disenador/productos/nuevo" onClick={close}>Agregar producto</NavLink>
            </>
          )}
          {user ? (
            <button className="navbar__link-button" onClick={() => { logout(); close(); }}>
              Cerrar sesión ({user.name})
            </button>
          ) : (
            <NavLink to="/ingresar" onClick={close}>Ingresar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}