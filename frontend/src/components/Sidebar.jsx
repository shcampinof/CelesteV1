function Sidebar({ vistaActual, onChangeView }) {
  const botonClase = (vista) =>
    'sidebar-button' + (vistaActual === vista ? ' active' : '');

  return (
    <aside className="sidebar">
      <button
        className={botonClase('inicio')}
        onClick={() => onChangeView('inicio')}
      >
        Inicio
      </button>

      <button
        className={botonClase('formulario')}
        onClick={() => onChangeView('formulario')}
      >
        Formulario de Entrevista
      </button>

      <button
        className={botonClase('registros')}
        onClick={() => onChangeView('registros')}
      >
        Usuarios asignados
      </button>

      <button
        className={botonClase('manual')}
        onClick={() => onChangeView('manual')}
      >
        Manual Interactivo
      </button>
    </aside>
  );
}

export default Sidebar;
