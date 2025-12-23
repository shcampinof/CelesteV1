const API_BASE_URL = 'http://localhost:4000/api';

export async function getRegistros() {
  const res = await fetch(`${API_BASE_URL}/registros`);
  if (!res.ok) throw new Error('Error al obtener registros');
  const data = await res.json();
  return data.data;
}

export async function getRegistroByDocumento(numeroIdentificacion) {
  const res = await fetch(`${API_BASE_URL}/registros/${numeroIdentificacion}`);
  if (!res.ok) throw new Error('No se encontró el registro');
  const data = await res.json();
  return data.data;
}

export async function updateRegistro(numeroIdentificacion, payload) {
  const res = await fetch(`${API_BASE_URL}/registros/${numeroIdentificacion}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error('Error al actualizar registro');
  const data = await res.json();
  return data.data;
}
