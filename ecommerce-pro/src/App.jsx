import { useState } from "react"
import Producto from "./components/Producto"
import productos from "./components/data/productos"
import "./styles/App.css"

// Define el componente principal de la aplicación.
function App() {

  // Crea el estado busqueda y la función para actualizarlo.
  const [busqueda, setBusqueda] = useState("")

  // Crea el estado disponibilidad para filtrar por todos, disponibles o agotados.
  const [disponibilidad, setDisponibilidad] = useState("todos")

  // Filtra los productos según el nombre buscado y su disponibilidad de stock.
  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase() // Convierte el nombre del producto a minúsculas.
      .includes(busqueda.toLowerCase()) // Comprueba si contiene el texto buscado.

    const coincideDisponibilidad =
      disponibilidad === "todos"
        ? true // Muestra todos los productos sin importar el stock.
        : disponibilidad === "disponibles"
        ? producto.stock > 0 // Muestra solo productos con stock mayor a cero.
        : producto.stock === 0 // Muestra solo productos agotados (stock en 0).

    return coincideNombre && coincideDisponibilidad
  })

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

      {/* Sección con botones para filtrar productos según su disponibilidad. */}
      <section className="filtros">

        {/* Botón que muestra todos los productos del catálogo. */}
        <button
          type="button"
          className={disponibilidad === "todos" ? "activo" : ""} // Aplica estilo activo si está seleccionado.
          onClick={() => setDisponibilidad("todos")} // Actualiza el estado para mostrar todos.
        >
          Todos
        </button>

        {/* Botón que muestra solo los productos con stock disponible. */}
        <button
          type="button"
          className={disponibilidad === "disponibles" ? "activo" : ""} // Aplica estilo activo si está seleccionado.
          onClick={() => setDisponibilidad("disponibles")} // Actualiza el estado a disponibles.
        >
          Disponibles
        </button>

        {/* Botón que muestra solo los productos sin stock. */}
        <button
          type="button"
          className={disponibilidad === "agotados" ? "activo" : ""} // Aplica estilo activo si está seleccionado.
          onClick={() => setDisponibilidad("agotados")} // Actualiza el estado a agotados.
        >
          Agotados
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