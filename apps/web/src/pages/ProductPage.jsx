import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { getProduct } from '../api/catalog.api.js';
import { useAsync } from '../utils/useAsync.js';
import { useAuth } from '../features/account/AuthContext.jsx';
import { canBuy, canManageCatalog } from '../features/account/permissions.js';
import { useCart } from '../features/cart/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import Spinner from '../components/ui/Spinner.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';

// Detalle del producto y controles de personalización (F3.1 a F3.8)
export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const cart = useCart();
  const { data: product, loading, error, reload } = useAsync(() => getProduct(id), [id]);
  // Si la persona viene de iniciar sesión, recupera las opciones que ya había elegido.
  const [values, setValues] = useState(location.state?.values || {});
  const [missing, setMissing] = useState([]);

  if (loading) return <Spinner label="Cargando producto…" />;
  if (error) return <ErrorMessage error={error} onRetry={reload} />;

  // Compra y personalización: solo para visitantes (que primero deben iniciar sesión) y clientes.
  const staff = canManageCatalog(user);
  const showShopping = !authLoading && !staff;

  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  // Manda a iniciar sesión y, al terminar, regresa a "from" con los datos de "resume".
  const askLogin = (message, from, resume) => navigate('/ingresar', { state: { from, message, resume } });

  const addToCart = () => {
    if (authLoading) return; // todavía se está comprobando la sesión guardada
    if (!user) {
      askLogin('Inicia sesión para agregar productos al carrito.', location, { values });
      return;
    }
    if (!canBuy(user)) return;

    // F3.8: no se continúa si falta información obligatoria
    const absent = product.options.filter((o) => o.required && !values[o.key]).map((o) => o.key);
    setMissing(absent);
    if (absent.length) return;
    cart.add({
      productId: product.id,
      name: product.name,
      basePrice: product.basePrice,
      customization: values,
    });
    navigate('/carrito');
  };

  const openAssistant = (e) => {
    if (authLoading) {
      e.preventDefault();
      return;
    }
    if (user) return; // con sesión, el enlace funciona normal
    e.preventDefault();
    askLogin('Inicia sesión para personalizar tu pieza con el asistente.', { pathname: `/personalizar/${product.id}` });
  };

  return (
    <article className="product">
      <Link to="/catalogo">← Volver al catálogo</Link>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="card__price">{formatPrice(product.basePrice)}</p>

      {product.dimensions && (
        <p>Medidas base: {product.dimensions.widthMm} × {product.dimensions.heightMm} × {product.dimensions.depthMm} mm</p>
      )}
      {product.materials.length > 0 && <p>Materiales compatibles: {product.materials.map((m) => m.name).join(', ')}</p>}

      {showShopping && (
        <>
          <h2>Personaliza tu pieza</h2>
          {product.options.map((o) => (
            <label className="field" key={o.id}>
              <span>{o.label}{o.required ? ' *' : ''}</span>
              {o.choices ? (
                <select value={values[o.key] || ''} onChange={(e) => set(o.key, e.target.value)}>
                  <option value="">Selecciona…</option>
                  {o.choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              ) : (
                <input type="text" value={values[o.key] || ''} onChange={(e) => set(o.key, e.target.value)} />
              )}
              {missing.includes(o.key) && <small className="field__error">Este campo es obligatorio.</small>}
            </label>
          ))}

          <div className="actions">
            <Button onClick={addToCart}>Agregar al carrito</Button>
            {/* F3.9 / F3.10: el chat recibe el producto; las opciones se enviarán cuando se implemente F4 */}
            <Link className="btn btn--secondary" to={`/personalizar/${product.id}`} onClick={openAssistant}>
              Personalizar con asistente
            </Link>
          </div>
        </>
      )}

      {staff && (
        // TODO (épica 6): aquí irán las acciones para administrar el producto (editar, retirar del catálogo).
        <p className="notice">
          Estás viendo este producto como personal de la empresa. Aquí aparecerán las acciones para administrarlo.
        </p>
      )}
    </article>
  );
}
