// Muestra y filtra por categoría (F2.5, F2.6)
/*export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="chips" role="group" aria-label="Categorías">
      <button className={`chip ${!selected ? 'is-active' : ''}`} onClick={() => onSelect('')}>Todas</button>
      {categories.map((c) => (
        <button
          key={c.id}
          className={`chip ${selected === c.slug ? 'is-active' : ''}`}
          aria-pressed={selected === c.slug}
          onClick={() => onSelect(c.slug)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
} */


export default function CategoryFilter({categories, selected, onSelect,}) {
  return (
    <select value={selected} onChange={(e) => onSelect(e.target.value)} aria-label="Categoría" className="category-select">
      <option value="">Todas</option>

      {categories.map((c) => (
        <option key={c.id} value={c.slug}>
          {c.name}
        </option>
      ))}
    </select>
  );
}


