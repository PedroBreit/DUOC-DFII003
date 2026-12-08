export async function listarEntrenamientos() {
  const response = await fetch(new URL('/api/entrenamientos', window.location.origin));
  if (!response.ok) throw new Error('No fue posible cargar los entrenamientos.');
  return response.json();
}
export async function obtenerDetalle(id) {
  const response = await fetch(new URL('/graphql', window.location.origin), {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ operationName: 'ObtenerEntrenamiento', query: 'query ObtenerEntrenamiento($id: ID!) { entrenamiento(id: $id) { id calorias ejercicios { nombre repeticiones } } }', variables: { id } })
  });
  if (!response.ok) throw new Error('No fue posible cargar el detalle.');
  const body = await response.json();
  if (body.errors?.length) throw new Error('La consulta GraphQL devolvió un error.');
  if (!body.data?.entrenamiento) throw new Error('Entrenamiento no encontrado.');
  return body.data.entrenamiento;
}
