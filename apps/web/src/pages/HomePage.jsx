import { Link } from 'react-router-dom';
import ProductCarousel from '../features/catalog/ProductCarousel.jsx';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Piezas impresas en 3D hechas a tu medida</h1>
        <p>Elige un modelo, cuéntanos qué necesitas y un diseñador lo ajusta contigo antes de fabricarlo.</p>
        <Link to="/catalogo" className="btn btn--primary">Explorar el catálogo</Link>
      </section>

      <ProductCarousel />
    </>
  );
}
