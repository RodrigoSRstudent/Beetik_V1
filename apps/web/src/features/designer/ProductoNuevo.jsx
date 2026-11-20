import { useEffect, useState } from 'react';
import { listCategories, createProduct } from '../../api/products.api.js';

const inicial = { categoryId: '', name: '', description: '', images: '', basePrice: '', available: true };

export default function ProductoNuevo() {
  const [form, setForm] = useState(inicial);
  const [categorias, setCategorias] = useState([]);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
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
    setOk('');
    setEnviando(true);
    try {
      await createProduct({
        categoryId: form.categoryId,
        name: form.name.trim(),
        description: form.description.trim(),
        images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
        basePrice: form.basePrice === '' ? null : Number(form.basePrice),
        available: form.available,
      });
      setOk('Producto agregado correctamente');
      setForm(inicial);
    } catch (err) {
      setError(err.message || 'No se pudo guardar el producto');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="container">
      <h1>Agregar producto</h1>
      <form onSubmit={enviar}>
        <label>
          Categoría
          <select name="categoryId" value={form.categoryId} onChange={cambiar} required>
            <option value="">Selecciona…</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>

        <label>
          Nombre
          <input name="name" value={form.name} onChange={cambiar} required />
        </label>

        <label>
          Descripción
          <textarea name="description" value={form.description} onChange={cambiar} required />
        </label>

        <label>
          Imágenes (una URL por línea)
          <textarea name="images" value={form.images} onChange={cambiar} />
        </label>

        <label>
          Precio base (vacío = requiere cotización)
          <input name="basePrice" type="number" min="0" step="0.01" value={form.basePrice} onChange={cambiar} />
        </label>

        <label>
          <input name="available" type="checkbox" checked={form.available} onChange={cambiar} /> Disponible
        </label>

        {error && <p role="alert">{error}</p>}
        {ok && <p>{ok}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar producto'}
        </button>
      </form>
    </section>
  );
}