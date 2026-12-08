import { http, graphql, HttpResponse } from 'msw';
import { workouts, workoutDetails } from './data';
export const handlers = [
  http.get('/api/entrenamientos', () => HttpResponse.json(workouts)),
  graphql.query('ObtenerEntrenamiento', ({ variables }) => {
    const info = workoutDetails[variables.id];
    return HttpResponse.json({ data: { entrenamiento: info ? { id: variables.id, ...info } : null } });
  })
];
