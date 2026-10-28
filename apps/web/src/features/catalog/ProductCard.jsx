import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format.js';

// Tarjeta reutilizable de producto (F2.4)
export default function ProductCard({ product }) {
  const image = product.images?.[0];
  return (
    <article className="card">
      <div className="card__image">
        {image ? <img src={image} alt={product.name} loading="lazy" /> : <span>Sin imagen</span>}
      </div>
      <div className="card__body">
        <p className="card__meta">{product.category?.name}</p>
        <h3>{product.name}</h3>
        <p className="card__price">{formatPrice(product.basePrice)}</p>
        <Link to={`/producto/${product.slug}`} className="btn btn--secondary">Ver detalle</Link>
      </div>
    </article>
  );
}
