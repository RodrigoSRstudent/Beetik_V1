import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCategories, createProduct } from '../../api/products.api.js';
import Button from '../../components/ui/Button.jsx';

const inicial = { categoryId: '', name: '', description: '', images: '', basePrice: '', available: true };

export default function ProductoNuevo() {
  const [form, setForm] = useState(inicial);
  const [categorias, setCategorias] = useState([]);
  const [error, setError] = useState('');
  const [creado, setCreado] = useState(null); // el producto recién guardado
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    listCategories()
      .then(setCategorias)
      .catch(() => setError('No se pudieron cargar las categorías'));
  }, []);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    setCreado(null);
    setEnviando(true);
    try {
      const producto = await createProduct({
        categoryId: form.categoryId,
        name: form.name.trim(),
        description: form.description.trim(),
        images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
        basePrice: form.basePrice === '' ? null : Number(form.basePrice),
        available: form.available,
      });
      setCreado(producto);
      setForm(inicial);
    } catch (err) {
      // El servidor manda el detalle de cada campo inválido en err.details
      setError(err.details?.map((d) => d.message).join(' ') || err.message || 'No se pudo guardar el producto');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="form form--wide" onSubmit={enviar}>
      <h1>Agregar producto</h1>

      {creado && (
        <p className="notice" role="status">
          Producto «{creado.name}» agregado correctamente. <Link to={`/producto/${creado.slug}`}>Ver producto</Link>
        </p>
      )}

      <label className="field">
        <span>Categoría</span>
        <select name="categoryId" value={form.categoryId} onChange={cambiar} required>
          <option value="">Selecciona…</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Nombre</span>
        <input name="name" value={form.name} onChange={cambiar} required maxLength={120} />
      </label>

      <label className="field">
        <span>Descripción</span>
        <textarea name="description" value={form.description} onChange={cambiar} required maxLength={2000} />
      </label>

      <label className="field">
        <span>Imágenes</span>
        <textarea name="images" value={form.images} onChange={cambiar} placeholder="https://…" />
        <small className="field__hint">Una por línea: una URL que empiece con http(s):// o una ruta que empiece con /</small>
      </label>

      <label className="field">
        <span>Precio base</span>
        <input name="basePrice" type="number" min="0" step="0.01" value={form.basePrice} onChange={cambiar} />
        <small className="field__hint">Déjalo vacío si el producto requiere cotización.</small>
      </label>

      <label className="field field--check">
        <input name="available" type="checkbox" checked={form.available} onChange={cambiar} />
        <span>Disponible</span>
      </label>

      {error && <p className="field__error" role="alert">{error}</p>}

      <Button type="submit" disabled={enviando}>
        {enviando ? 'Guardando…' : 'Guardar producto'}
      </Button>
    </form>
  );
}
