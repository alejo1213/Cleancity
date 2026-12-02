// Recoleccion.jsx — pantalla completa de recolecciones.
// Aquí vive el ESTADO: los datos, la búsqueda y los filtros.

import { useState } from "react";
import Tablarecolecciones from "./Tablarecolecciones";
import "./Recoleccion.css";

// Datos de ejemplo. Más adelante vendrán de tu base de datos.
// Las fechas van como "año-mes-día" para poder ordenarlas y compararlas fácil.
const DATOS_INICIALES = [
  { id: 1, residuo: "Reciclable", estado: "pendiente", lugar: "Calle 8 #12-30", cantidad: 12, fecha: "2024-03-01" },
  { id: 2, residuo: "General", estado: "pendiente", lugar: "Carrera 30 #5-10", cantidad: 25, fecha: "2024-03-05" },
  { id: 3, residuo: "General", estado: "recogido", lugar: "Calle 8 #12-30", cantidad: 20, fecha: "2024-02-12" },
  { id: 4, residuo: "Orgánico", estado: "recogido", lugar: "Carrera 30 #5-10", cantidad: 16, fecha: "2024-01-24" },
  { id: 5, residuo: "General", estado: "cancelado", lugar: "Calle 8 #12-30", cantidad: 39, fecha: "2024-01-15" },
  { id: 6, residuo: "Peligroso", estado: "pendiente", lugar: "Avenida 2 #8-45", cantidad: 5, fecha: "2024-03-10" },
];

export default function Recoleccion() {
  // ---------- ESTADO ----------
  // useState devuelve [valor actual, función para cambiarlo].
  const [recolecciones, setRecolecciones] = useState(DATOS_INICIALES);
  const [busqueda, setBusqueda] = useState("");            // texto del buscador
  const [filtroEstado, setFiltroEstado] = useState("todos");   // "todos" | "pendiente" | ...
  const [filtroResiduo, setFiltroResiduo] = useState("todos"); // "todos" | "Reciclable" | ...

  // ---------- ACCIÓN: CANCELAR ----------
  function cancelar(id) {
    // .map() recorre la lista y devuelve una NUEVA lista.
    // Si el id coincide, devolvemos una copia con el estado cambiado
    // ({ ...r } copia todas las propiedades, y luego sobrescribimos estado).
    // Si no coincide, devolvemos la recolección sin tocar.
    const nuevaLista = recolecciones.map((r) =>
      r.id === id ? { ...r, estado: "cancelado" } : r
    );
    setRecolecciones(nuevaLista); // React ve la lista nueva y vuelve a dibujar
  }

  // ---------- DATOS CALCULADOS ----------
  // No guardamos la lista filtrada en un estado: la calculamos cada vez.
  // .filter() se queda solo con las recolecciones que cumplan las 3 condiciones.
  const visibles = recolecciones.filter((r) => {
    const texto = busqueda.toLowerCase(); // pasamos a minúsculas para no distinguir mayúsculas

    // ¿El texto aparece en el lugar o en el tipo de residuo?
    const coincideBusqueda =
      r.lugar.toLowerCase().includes(texto) ||
      r.residuo.toLowerCase().includes(texto);

    // Si el filtro está en "todos", pasa cualquiera; si no, debe coincidir exacto.
    const coincideEstado = filtroEstado === "todos" || r.estado === filtroEstado;
    const coincideResiduo = filtroResiduo === "todos" || r.residuo === filtroResiduo;

    return coincideBusqueda && coincideEstado && coincideResiduo;
  });

  // ---------- LO QUE SE DIBUJA ----------
  return (
    <div className="recoleccion">
      <h1>Recolecciones</h1>
      <p className="subtitulo">Busca, filtra y gestiona tus recolecciones</p>

      {/* Barra de filtros */}
      <div className="filtros">
        {/* Input controlado: su valor viene del estado y cada tecla lo actualiza.
            onChange se ejecuta con cada cambio; e.target.value es el texto actual. */}
        <input
          type="search"
          placeholder="Buscar por lugar o residuo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
          <option value="todos">Todos los estados</option>
          <option value="pendiente">Pendiente</option>
          <option value="recogido">Recogido</option>
          <option value="cancelado">Cancelado</option>
        </select>

        <select value={filtroResiduo} onChange={(e) => setFiltroResiduo(e.target.value)}>
          <option value="todos">Todos los residuos</option>
          <option value="Reciclable">Reciclable</option>
          <option value="General">General</option>
          <option value="Orgánico">Orgánico</option>
          <option value="Peligroso">Peligroso</option>
        </select>
      </div>

      {/* Contador: cuántas se muestran de cuántas hay en total */}
      <p className="contador">
        Mostrando {visibles.length} de {recolecciones.length} recolecciones
      </p>

      {/* Si hay resultados mostramos la tabla; si no, un mensaje.
          Le pasamos a la tabla la lista filtrada y la función cancelar. */}
      {visibles.length > 0 ? (
        <Tablarecolecciones recolecciones={visibles} onCancelar={cancelar} />
      ) : (
        <p className="vacio">No se encontraron recolecciones con esos filtros.</p>
      )}
    </div>
  );
}