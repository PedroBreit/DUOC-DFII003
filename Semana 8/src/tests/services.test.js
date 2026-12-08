import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { listarEntrenamientos, obtenerDetalle } from '../services/entrenamientos';
test('REST devuelve doce entrenamientos', async () => { expect(await listarEntrenamientos()).toHaveLength(12); });
test('GraphQL devuelve ejercicios y calorías', async () => { const data = await obtenerDetalle('2'); expect(data.calorias).toBe(390); expect(data.ejercicios[0].nombre).toBe('Sentadillas'); });
test('REST identifica errores de red HTTP', async () => { server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 503 }))); await expect(listarEntrenamientos()).rejects.toThrow('No fue posible'); });
test('GraphQL identifica respuestas HTTP fallidas', async () => { server.use(http.post('/graphql', () => new HttpResponse(null, { status: 500 }))); await expect(obtenerDetalle('1')).rejects.toThrow('No fue posible'); });
test('GraphQL identifica errores del servidor', async () => { server.use(http.post('/graphql', () => HttpResponse.json({ errors: [{ message: 'Fallo' }] }))); await expect(obtenerDetalle('1')).rejects.toThrow('GraphQL'); });
test('GraphQL maneja entrenamiento inexistente', async () => { await expect(obtenerDetalle('999')).rejects.toThrow('no encontrado'); });

test.each(['7','8','9','10','11','12'])('GraphQL entrega detalles de rutina nueva %s', async (id) => { const data = await obtenerDetalle(id); expect(data.ejercicios).toHaveLength(3); expect(data.calorias).toBeGreaterThan(0); });
