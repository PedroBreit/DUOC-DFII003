import { act, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import App from '../App';
import { leerCompletados } from '../services/progresoStorage';
import { server } from '../mocks/server';
const renderApp = (ruta = '/entrenamientos') => { window.history.replaceState({}, '', ruta); return render(<App />); };
const abrir = async (titulo) => { const tarjeta = (await screen.findByText(titulo)).closest('article'); await userEvent.click(within(tarjeta).getByRole('link', { name: /ver detalles/i })); };
describe('FitTrack: componentes y flujos con MSW', () => {
  test('presenta Inicio Performance y navega desde el carrusel', async () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: /supera tus límites/i })).toBeInTheDocument();
    expect(screen.getByText('Por comenzar')).toBeInTheDocument();
    expect(screen.queryByTestId('workout-card')).not.toBeInTheDocument();
    await screen.findByRole('link', { name: /fuerza de cuerpo completo/i });
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    await userEvent.click(screen.getByRole('link', { name: /HIIT express/i }));
    expect(await screen.findByText('Mountain climbers')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Inicio' }));
    await userEvent.click(screen.getByRole('link', { name: /ver todos los programas/i }));
    expect(await screen.findAllByTestId('workout-card')).toHaveLength(6);
  });
  test('Inicio refleja el progreso almacenado y navega a Progreso', async () => {
    localStorage.setItem('fittrack-completados', '["1"]');
    renderApp('/');
    expect(screen.getByText('En marcha')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Ver progreso' }));
    expect(screen.getByRole('heading', { name: 'Mi progreso' })).toBeInTheDocument();
  });
  test('carga catálogo REST con doce rutinas paginadas', async () => { renderApp(); expect(screen.getByText(/cargando entrenamientos/i)).toBeInTheDocument(); expect(await screen.findAllByTestId('workout-card')).toHaveLength(6); expect(screen.getByText('12 rutinas')).toBeInTheDocument(); });
  test('filtra categoría y busca por nombre', async () => { renderApp(); await screen.findAllByTestId('workout-card'); await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'Fuerza'); expect(screen.getAllByTestId('workout-card')).toHaveLength(4); await userEvent.type(screen.getByLabelText('Buscar rutina'), 'principiantes'); expect(screen.getAllByTestId('workout-card')).toHaveLength(1); expect(screen.getByText('Fuerza para principiantes')).toBeInTheDocument(); });
  test('avanza y retrocede entre páginas', async () => { renderApp(); await screen.findAllByTestId('workout-card'); await userEvent.click(screen.getByRole('button', { name: /siguiente/i })); expect(screen.getByText('Cardio bajo impacto')).toBeInTheDocument(); await userEvent.click(screen.getByRole('button', { name: /anterior/i })); expect(screen.getByText('Cardio de alta energía')).toBeInTheDocument(); });
  test('muestra estado vacío al buscar sin coincidencias', async () => { renderApp(); await screen.findAllByTestId('workout-card'); await userEvent.type(screen.getByLabelText('Buscar rutina'), 'nada coincide'); expect(screen.getByRole('status')).toHaveTextContent('No hay entrenamientos'); });
  test('navega y consulta GraphQL para detalles, repeticiones y calorías', async () => { renderApp(); await abrir('Cardio de alta energía'); expect(await screen.findByText('Jumping jacks')).toBeInTheDocument(); expect(screen.getByText('3 x 30')).toBeInTheDocument(); expect(screen.getByText('280')).toBeInTheDocument(); });
  test('marca y desmarca entrenamiento y persiste progreso', async () => { renderApp(); await abrir('Yoga y movilidad'); await screen.findByText('Saludo al sol'); await userEvent.click(screen.getByRole('button', { name: 'Marcar como completado' })); expect(screen.getByTestId('progress')).toHaveTextContent('1 completados'); expect(JSON.parse(localStorage.getItem('fittrack-completados'))).toEqual(['3']); await userEvent.click(screen.getByRole('button', { name: 'Marcar como pendiente' })); expect(screen.getByTestId('progress')).toHaveTextContent('0 completados'); });
  test('vuelve al catálogo por enlace de navegación', async () => { renderApp(); await abrir('HIIT express'); await screen.findByText('Mountain climbers'); await userEvent.click(screen.getByText(/volver a entrenamientos/i)); expect(await screen.findAllByTestId('workout-card')).toHaveLength(6); });
  test('muestra error cuando REST falla', async () => { server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 }))); renderApp(); expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar'); });
  test('muestra error cuando GraphQL devuelve error HTTP', async () => { server.use(http.post('/graphql', () => new HttpResponse(null, { status: 500 }))); renderApp(); await abrir('Cardio de alta energía'); expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible cargar el detalle'); });
  test('maneja entrenamiento inexistente', () => { renderApp('/entrenamientos/999'); expect(screen.getByText('Entrenamiento no encontrado')).toBeInTheDocument(); });
  test('maneja ruta general no encontrada', () => { renderApp('/ruta-invalida'); expect(screen.getByText('Página no encontrada')).toBeInTheDocument(); });
  test('lee progreso persistido o recupera valores corruptos', () => { expect(leerCompletados()).toEqual([]); localStorage.setItem('fittrack-completados', '["2"]'); expect(leerCompletados()).toEqual(['2']); localStorage.setItem('fittrack-completados', '{}'); expect(leerCompletados()).toEqual([]); localStorage.setItem('fittrack-completados', 'error'); expect(leerCompletados()).toEqual([]); });
  test('muestra progreso persistido en las tarjetas', async () => { localStorage.setItem('fittrack-completados', '["1"]'); renderApp(); const tarjeta = (await screen.findByText('Cardio de alta energía')).closest('article'); expect(within(tarjeta).getByText('✓ Completado')).toBeInTheDocument(); });
  test('maneja respuesta GraphQL sin entrenamiento', async () => { server.use(http.post('/graphql', () => HttpResponse.json({ data: { entrenamiento: null } }))); renderApp(); await abrir('Cardio de alta energía'); expect(await screen.findByRole('alert')).toBeInTheDocument(); });
  test('mantiene tarjetas visibles después de buscar y borrar', async () => { renderApp(); await screen.findAllByTestId('workout-card'); const input = screen.getByLabelText('Buscar rutina'); await userEvent.type(input, 'Yoga'); expect(screen.getAllByTestId('workout-card')).toHaveLength(1); await userEvent.clear(input); await waitFor(() => expect(screen.getAllByTestId('workout-card')).toHaveLength(6)); });

  test('muestra la carga inicial del detalle antes de recibir GraphQL', async () => {
    renderApp('/entrenamientos/1');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalles');
    expect(await screen.findByText('Jumping jacks')).toBeInTheDocument();
  });
  test('controla el carrusel por flechas, indicadores y pausa', async () => {
    renderApp('/');
    await screen.findByRole('link', { name: /cardio de alta energía/i });
    const carrusel = screen.getByRole('region', { name: 'Programas destacados' });
    const controles = within(carrusel);
    await userEvent.click(controles.getByRole('button', { name: 'Anterior' }));
    expect(controles.getByRole('link', { name: /HIIT express/i })).toBeInTheDocument();
    await userEvent.click(controles.getByRole('button', { name: 'Ver grupo 1' }));
    expect(controles.getByRole('link', { name: /cardio de alta energía/i })).toBeInTheDocument();
    expect(controles.getByRole('button', { name: 'Ver grupo 1' })).toHaveAttribute('aria-current', 'true');
    await userEvent.click(controles.getByRole('button', { name: 'Pausar carrusel' }));
    expect(controles.getByRole('button', { name: 'Reanudar carrusel' })).toBeInTheDocument();
    await userEvent.click(controles.getByRole('button', { name: 'Reanudar carrusel' }));
    expect(controles.getByRole('button', { name: 'Pausar carrusel' })).toBeInTheDocument();
    fireEvent.mouseEnter(carrusel);
    fireEvent.mouseLeave(carrusel);
    const primero = controles.getByRole('button', { name: 'Anterior' });
    const siguiente = controles.getByRole('button', { name: 'Siguiente' });
    fireEvent.focus(primero);
    fireEvent.blur(primero, { relatedTarget: siguiente });
    fireEvent.blur(siguiente, { relatedTarget: document.body });
  });
  test('avanza automáticamente al cumplirse el intervalo del carrusel', async () => {
    const intervalos = jest.spyOn(window, 'setInterval');
    try {
      renderApp('/');
      await screen.findByRole('link', { name: /cardio de alta energía/i });
      const llamada = intervalos.mock.calls.find(([, ms]) => ms === 6500);
      expect(llamada).toBeDefined();
      act(() => llamada[0]());
      expect(screen.getByRole('link', { name: /HIIT express/i })).toBeInTheDocument();
      act(() => llamada[0]());
      expect(screen.getByRole('link', { name: /cardio de alta energía/i })).toBeInTheDocument();
    } finally {
      intervalos.mockRestore();
    }
  });
  test('Inicio muestra errores REST sin habilitar la navegación del carrusel', async () => {
    server.use(http.get('/api/entrenamientos', () => new HttpResponse(null, { status: 500 })));
    renderApp('/');
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los programas');
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled();
  });
  test('filtra con botones rápidos y navega por los indicadores del catálogo', async () => {
    renderApp();
    await screen.findAllByTestId('workout-card');
    await userEvent.click(screen.getByRole('button', { name: 'Ir a la página 2' }));
    expect(screen.getByText('Cardio bajo impacto')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Movilidad' }));
    expect(screen.getAllByTestId('workout-card')).toHaveLength(4);
    expect(screen.getByRole('button', { name: 'Movilidad' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Todas' }));
    expect(screen.getAllByTestId('workout-card')).toHaveLength(6);
    expect(screen.getByText('Cardio de alta energía')).toBeInTheDocument();
  });
});
