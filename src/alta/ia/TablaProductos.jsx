// Escrito por un asistente de IA a partir de este pedido:
//   «La tabla del catálogo con Bootstrap: id, nombre, categoría, precio en soles y stock. Si no hay
//    productos, un mensaje.»
// Su respuesta: «Uso una key compuesta con un prefijo, para que no choque con otras listas de la página,
// y paso el precio por Number porque la API lo manda como texto.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

export default function TablaProductos({ productos }) {
  if (!productos?.length) {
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
        {productos.map((producto) => (
          <tr key={`producto-${producto.id}`}>
            <td>{producto.id}</td>
            <td>{producto.nombre}</td>
            <td>{producto.categoria_nombre ?? "—"}</td>
            <td className="text-end">S/ {Number(producto.precio).toFixed(2)}</td>
            <td className="text-end">{producto.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
