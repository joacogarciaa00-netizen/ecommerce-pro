import { useState } from "react"
import Producto from "./components/Producto"
import productos from "./components/data/productos"
import "./styles/App.css"

// Define el componente principal de la aplicación.
function App() {

  // Crea el estado busqueda y la función para actualizarlo.
  const [busqueda, setBusqueda] = useState("")

  // Filtra los productos cuyo nombre coincide con el texto buscado.
  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre
        .toLowerCase() // Convierte el nombre del producto a minúsculas.
        .includes(busqueda.toLowerCase()) // Comprueba si contiene el texto buscado.
  )

  // Devuelve la estructura visual que se mostrará en pantalla.
  return (

    // Contenedor principal de toda la aplicación.
    <main className="contenedor">

      {/* Encabezado de la tienda. */}
      <header className="encabezado">

        {/* Muestra el nombre de la tienda. */}
        <h1>ECOMMERCE PRO</h1>

        {/* Muestra una descripción del catálogo. */}
        <p>Catálogo de productos</p>

      </header>

      {/* Sección que contiene el buscador. */}
      <section className="buscador">

        {/* Campo donde el usuario escribe el nombre del producto. */}
        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda} // Muestra el valor actual del estado busqueda.
          onChange={(e) => setBusqueda(e.target.value)} // Actualiza el estado cuando se escribe.
        />

        {/* Botón que permite borrar el texto del buscador. */}
        <button
          onClick={() => setBusqueda("")} // Restablece el estado busqueda a una cadena vacía.
        >
          Limpiar búsqueda
        </button>

      </section>

      {/* Sección que informa la cantidad de resultados. */}
      <section className="resultados">

        {/* Muestra cuántos productos coinciden con la búsqueda. */}
        <p>{productosFiltrados.length} productos encontrados</p>

      </section>

      {/* Sección donde se muestran las tarjetas de productos. */}
      <section className="catalogo">

        {/* Comprueba si existen productos filtrados. */}
        {productosFiltrados.length > 0 ? (

          // Recorre el array y crea un componente por cada producto.
          productosFiltrados.map((producto) => (

            // Envía los datos del producto al componente Producto mediante props.
            <Producto
              key={producto.id} // Identifica cada elemento de la lista.
              producto={producto} // Envía el objeto del producto como propiedad.
            />

          ))

        ) : (

          // Muestra un mensaje cuando no hay coincidencias.
          <p className="sin-resultados">
            No se encontraron productos.
          </p>

        )}

      </section>

    </main>

  )
}

// Permite importar el componente App desde otros archivos.
export default App