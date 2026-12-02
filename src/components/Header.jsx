
// Agrega mostrarRecoleccion entre las llaves de los parámetros:
function Header({ mostrarInicio, mostrarRecoleccion, mostrarUsuario, mostrarUbicacion, mostrarAtencionUsuario }) {
  // mostrarInicio es nueva: es la función que App le entrega para cambiar a la vista "inicio"
  return (
    <header className="header">
      <div className="logo">
        🌱 CleanCity
      </div>

      <nav>
        {/* Antes era <a href="#">Inicio</a>. Ahora es un botón que llama a mostrarInicio */}
        <button onClick={mostrarInicio}>
          Inicio
        </button>

        <button onClick={mostrarRecoleccion}>
         Recolección
        </button>

        <button onClick={mostrarUsuario}>
          Usuario
        </button>

        <button onClick={mostrarUbicacion}>
          Ubicación
        </button>

        <button onClick={mostrarAtencionUsuario}>
          Atencion al Cliente
        </button>
      </nav>
    </header>
  );
}

export default Header;
