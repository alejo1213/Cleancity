// Tablarecolecciones.jsx — solo dibuja la tabla.
// No guarda datos: los recibe por props desde Recoleccion.jsx.
//   recolecciones: la lista que debe mostrar (ya filtrada)
//   onCancelar: función que se ejecuta al presionar "Cancelar"

import Estado from "./Estado";

// Convierte "2024-03-01" en "01/03/2024" para mostrarla al usuario.
// split("-") la parte en ["2024","03","01"], reverse() la voltea y join("/") la une.
function formatearFecha(fecha) {
  return fecha.split("-").reverse().join("/");
}

export default function Tablarecolecciones({ recolecciones, onCancelar }) {
  return (
    // Este contenedor permite hacer scroll horizontal en pantallas pequeñas.
    <div className="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>Residuo</th>
            <th>Estado</th>
            <th>Ubicación</th>
            <th>Cantidad</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* .map() crea una fila por cada recolección.
              key={r.id} ayuda a React a identificar cada fila; debe ser único. */}
          {recolecciones.map((r) => (
            <tr key={r.id}>
              <td>{r.residuo}</td>
              <td><Estado tipo={r.estado} /></td>
              <td>{r.lugar}</td>
              <td>{r.cantidad} kg</td>
              <td>{formatearFecha(r.fecha)}</td>
              <td>
                {/* Solo se puede cancelar si está pendiente.
                    () => onCancelar(r.id) evita que la función se ejecute al dibujar;
                    solo se ejecuta cuando se hace clic. */}
                {r.estado === "pendiente" ? (
                  <button className="btn-cancelar" onClick={() => onCancelar(r.id)}>
                    Cancelar
                  </button>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}