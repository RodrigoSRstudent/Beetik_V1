import { Link } from 'react-router-dom';
import { useCart } from '../features/cart/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function CartPage() {
  const { items, subtotal, hasPendingQuote, setQuantity, remove } = useCart();

  if (items.length === 0) {
    return (
      <EmptyState title="Tu carrito está vacío">
        <Link to="/catalogo">Explora el catálogo</Link> para elegir un modelo.
      </EmptyState>
    );
  }

  return (
    <>
      <h1>Carrito</h1>
      <ul className="list">
        {items.map((item) => (
          <li key={item.key} className="list__item">
            <div>
              <strong>{item.name}</strong>
              <p>{Object.entries(item.customization).map(([k, v]) => `${k}: ${v}`).join(' · ') || 'Sin personalización'}</p>
              <p>{formatPrice(item.basePrice)}</p>
            </div>
            <div className="list__actions">
              <input
                type="number"
                min="1"
                aria-label={`Cantidad de ${item.name}`}
                value={item.quantity}
                onChange={(e) => setQuantity(item.key, Number(e.target.value))}
              />
              <Button variant="secondary" onClick={() => remove(item.key)}>Quitar</Button>
            </div>
          </li>
        ))}
      </ul>

      <p><strong>Subtotal estimado: {formatPrice(subtotal)}</strong></p>
      {hasPendingQuote && <p>Algunos productos se cotizan después de revisar tu solicitud.</p>}
      {/* TODO F5.11 / F5.12 / B4.6: resumen previo y creación de la solicitud */}
      <Button disabled title="Pendiente: F5.11 y B4.6">Enviar solicitud</Button>
    </>
  );
}
