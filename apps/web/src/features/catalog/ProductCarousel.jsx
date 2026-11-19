import { Link } from 'react-router-dom';
import { getProducts } from '../../api/catalog.api.js';
import { useAsync } from '../../utils/useAsync.js';
import { formatPrice } from '../../utils/format.js';
import Spinner from '../../components/ui/Spinner.jsx';
import ErrorMessage from '../../components/ui/ErrorMessage.jsx';

const MAX_PRODUCTS = 12; // cuántos productos del catálogo se muestran
const MIN_PER_GROUP = 6; // mínimo de tarjetas por vuelta, para que nunca queden huecos al repetirse
const SECONDS_PER_ITEM = 6; // velocidad: más segundos por tarjeta = más lento

// Carrusel de productos para la página de inicio.
// Se mueve solo, en bucle y lento; se pausa al pasar el mouse o al enfocarlo con el teclado.
// A la izquierda hay una zona que, al pasar el mouse, muestra "Ver catálogo" y lleva a /catalogo.
export default function ProductCarousel() {
  const { data, loading, error, reload } = useAsync(() => getProducts(), []);

  if (loading) return <Spinner label="Cargando productos…" />;
  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (!data || data.length === 0) return null; // sin productos no se muestra el carrusel

  const base = data.slice(0, MAX_PRODUCTS);
  // Si hay pocos productos, se repiten hasta llenar una vuelta completa.
  const group =
    base.length >= MIN_PER_GROUP
      ? base
      : Array.from({ length: Math.ceil(MIN_PER_GROUP / base.length) }, () => base).flat();

  // Para el movimiento continuo se dibujan dos vueltas iguales; la segunda es solo visual
  // (oculta para lectores de pantalla y fuera del orden del teclado).
  const renderGroup = (hidden) => (
    <ul className="carousel__group" aria-hidden={hidden ? 'true' : undefined}>
      {group.map((p, i) => {
        const image = p.images?.[0];
        return (
          <li key={`${p.id}-${i}`}>
            <Link to={`/producto/${p.slug}`} className="card carousel__item" tabIndex={hidden ? -1 : undefined}>
              <div className="card__image">
                {image ? <img src={image} alt="" loading="lazy" /> : <span>Sin imagen</span>}
              </div>
              <div className="card__body">
                <h3>{p.name}</h3>
                <p className="card__price">{formatPrice(p.basePrice)}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className="home-products" aria-label="Productos del catálogo">
      <h2>Algunos de nuestros productos</h2>
      <div className="carousel">
        <Link to="/catalogo" className="carousel__cta">Ver catálogo</Link>
        <div className="carousel__viewport">
          <div className="carousel__track" style={{ '--carousel-duration': `${group.length * SECONDS_PER_ITEM}s` }}>
            {renderGroup(false)}
            {renderGroup(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
