// PARTE 1 — La tabla del catálogo: solo muestra lo que recibe por props. Comprueben con: npm run duelo
export default function TablaProductos({ productos }) {
  if (productos.length === 0) {
    return <p className="text-body-secondary">No hay productos para mostrar.</p>;
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead className="table-dark">
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Nombre</th>
          <th scope="col">Categoría</th>
          <th scope="col" className="text-end">Precio</th>
          <th scope="col" className="text-end">Stock</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td>{p.categoria_nombre}</td>
            <td className="text-end">S/ {Number(p.precio).toFixed(2)}</td>
            <td className="text-end">{p.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
