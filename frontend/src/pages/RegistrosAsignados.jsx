import { useEffect, useState } from 'react';
import { getRegistros } from '../services/api.js';

function RegistrosAsignados({ onSelectRegistro }) {
  const [registros, setRegistros] = useState([]);
  const [filtro, setFiltro] = useState('');

  useEffect(() => {
    async function cargar() {
      try {
        const data = await getRegistros();
        setRegistros(data);
      } catch (err) {
        console.error(err);
        alert('Error cargando registros asignados');
      }
    }
    cargar();
  }, []);

  const registrosFiltrados = registros.filter((r) => {
    const texto = `${r.numeroIdentificacion} ${r.nombre}`.toLowerCase();
    return texto.includes(filtro.toLowerCase());
  });

  return (
    <div className="card">
      <h2>Usuarios asignados</h2>

      <div className="table-toolbar">
        <input
          type="text"
          placeholder="Buscar por identificación o nombre..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="input-text"
        />
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Número de Identificación</th>
              <th>Nombre de Usuario</th>
              <th>Establecimiento de Reclusión</th>
              <th>Autoridad a Cargo</th>
              <th>Defensor Asignado al usuario en Vision Web</th>
              <th>No. de proceso</th>
            </tr>
          </thead>
          <tbody>
            {registrosFiltrados.map((r) => (
              <tr
                key={r.numeroIdentificacion}
                onClick={() => onSelectRegistro(r.numeroIdentificacion)}
                className="clickable-row"
              >
                <td>{r.numeroIdentificacion}</td>
                <td>{r.nombre}</td>
                <td>{r.establecimientoReclusion}</td>
                <td>{r.autoridadCargo}</td>
                <td>{r.defensorVisionWeb}</td>
                <td>{r.numeroProceso}</td>
              </tr>
            ))}

            {registrosFiltrados.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '1rem' }}>
                  No hay registros para mostrar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="hint-text">
        Haga clic sobre una fila para abrir el formulario de entrevista del usuario seleccionado.
      </p>
    </div>
  );
}

export default RegistrosAsignados;
