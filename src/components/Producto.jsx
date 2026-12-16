// Define el componente Producto y recibe los datos del producto mediante props.
function Producto({ producto }) {

  // Devuelve el contenido HTML que React mostrará en pantalla.
  return (

    // Crea el contenedor principal de la tarjeta del producto.
    <article className="producto">

      {/* Contiene la imagen del producto. */}
      <div className="producto-imagen">

        {/* Muestra la imagen y su descripción alternativa. */}
        <img
          src={producto.imagen} // Obtiene la dirección de la imagen del objeto producto.
          alt={producto.nombre} // Utiliza el nombre del producto como descripción de la imagen.
        />
      </div>

      {/* Muestra el código identificador del producto. */}
      <span className="codigo">
        {producto.codigo}
      </span>

      {/* Muestra el nombre del producto. */}
      <h2>{producto.nombre}</h2>

      {/* Muestra la categoría a la que pertenece el producto. */}
      <p className="categoria">
        {producto.categoria}
      </p>

      {/* Muestra el precio con formato numérico argentino. */}
      <p className="precio">
        ${producto.precio.toLocaleString("es-AR")}
      </p>

      {/* Muestra la cantidad de unidades disponibles. */}
      <p className="stock">
        Stock: {producto.stock} unidades
      </p>

      {/* Asigna una clase CSS dependiendo de la cantidad de stock. */}
      <span className={
        producto.stock > 0
          ? "disponible" // Si el stock es mayor que cero, asigna la clase disponible.
          : "agotado" // Si el stock es cero, asigna la clase agotado.
      }>

        {/* Muestra un mensaje según la disponibilidad del producto. */}
        {producto.stock > 0
          ? "Disponible" // Si hay stock, muestra Disponible.
          : "Sin stock" // Si no hay stock, muestra Sin stock.
        }

      </span>

    </article>
  )
}

// Exporta el componente para poder utilizarlo en otros archivos.
export default Producto