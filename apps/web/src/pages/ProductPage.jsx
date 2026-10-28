import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProduct } from '../api/catalog.api.js';
import { useAsync } from '../utils/useAsync.js';
import { useCart } from '../features/cart/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import Spinner from '../components/ui/Spinner.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';

// Detalle del producto y controles de personalización (F3.1 a F3.8)
export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cart = useCart();
  const { data: product, loading, error, reload } = useAsync(() => getProduct(id), [id]);
  const [values, setValues] = useState({});
  const [missing, setMissing] = useState([]);

  if (loading) return <Spinner label="Cargando producto…" />;
  if (error) return <ErrorMessage error={error} onRetry={reload} />;

  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  const addToCart = () => {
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
        <Link className="btn btn--secondary" to={`/personalizar/${product.id}`}>Personalizar con asistente</Link>
      </div>
    </article>
  );
}
