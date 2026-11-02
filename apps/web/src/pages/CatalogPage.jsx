import { useState } from 'react';
import { getCategories, getProducts } from '../api/catalog.api.js';
import { useAsync } from '../utils/useAsync.js';
import ProductCard from '../features/catalog/ProductCard.jsx';
import CategoryFilter from '../features/catalog/CategoryFilter.jsx';
import Spinner from '../components/ui/Spinner.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function CatalogPage() {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const categories = useAsync(getCategories, []);
  const products = useAsync(() => getProducts({ category, search }), [category, search]);

  return (
    <>
      <h1>Catálogo</h1>

      {/*<div className="toolbar">
        <label className="field">
          <span>Buscar</span>
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nombre o palabra clave" />
        </label>
        {categories.data && <CategoryFilter categories={categories.data} selected={category} onSelect={setCategory} />}
      </div> */}

        <div className="toolbar">
        <label className="field">
        <span>Buscar</span>

       <div className="search-group">
          {categories.data && (
           <CategoryFilter categories={categories.data} selected={category} onSelect={setCategory}/>
          )}

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Nombre o palabra clave"
      />
    </div>
  </label>
</div>



      {products.loading && <Spinner label="Cargando productos…" />}
      {products.error && <ErrorMessage error={products.error} onRetry={products.reload} />}
      {products.data?.length === 0 && (
        <EmptyState title="No encontramos productos">Prueba con otra categoría o con otra palabra.</EmptyState>
      )}
      {products.data?.length > 0 && (
        <div className="grid">
          {products.data.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}
