/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DE INTEGRACION DEL CATALOGO
   ========================================= */

import {
  render,
  screen,
  within,
  waitFor,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { MemoryRouter } from 'react-router-dom';

import Destinos from '../pages/Destinos';

import {
  obtenerDestinos,
} from '../services/destinosService';

/* =========================================
   SIMULACION DEL SERVICIO REST
   ========================================= */

jest.mock('../services/destinosService', () => ({
  obtenerDestinos: jest.fn(),
}));

/* =========================================
   DATOS DE PRUEBA
   ========================================= */

const destinosPrueba = [
  {
    id: 1,
    nombre: 'San Pedro de Atacama',
    pais: 'Chile',
    descripcion: 'Descubre el desierto de Atacama.',
    actividad: 'Valle de la Luna',
  },
  {
    id: 2,
    nombre: 'Cusco',
    pais: 'Perú',
    descripcion: 'Explora la cultura de los incas.',
    actividad: 'Machu Picchu',
  },
  {
    id: 3,
    nombre: 'Río de Janeiro',
    pais: 'Brasil',
    descripcion: 'Disfruta playas y paisajes.',
    actividad: 'Cristo Redentor',
  },
];

const CLAVE_FAVORITOS =
  'horizonte-viajes-favoritos';

/* =========================================
   FUNCIONES AUXILIARES
   ========================================= */

function renderizarDestinos() {
  return render(
    <MemoryRouter>
      <Destinos />
    </MemoryRouter>
  );
}

async function esperarCatalogo() {
  return screen.findByRole('region', {
    name: 'Catálogo de destinos',
  });
}

function obtenerNombresVisibles() {
  const catalogo = screen.getByRole('region', {
    name: 'Catálogo de destinos',
  });

  return within(catalogo)
    .getAllByRole('heading', { level: 2 })
    .map((elemento) => elemento.textContent);
}

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Pagina Destinos', () => {

  beforeEach(() => {
    localStorage.clear();

    obtenerDestinos.mockReset();

    obtenerDestinos.mockResolvedValue(
      destinosPrueba
    );
  });

  test('Muestra el encabezado principal del catalogo', async () => {
    renderizarDestinos();

    expect(
      screen.getByRole('heading', {
        name: 'Destinos para descubrir.',
      })
    ).toBeInTheDocument();

    await esperarCatalogo();
  });

  test('Muestra un indicador mientras carga los destinos', async () => {
    let resolver;

    obtenerDestinos.mockReturnValue(
      new Promise((resolve) => {
        resolver = resolve;
      })
    );

    renderizarDestinos();

    expect(
      screen.getByRole('status')
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Cargando destinos disponibles.'
      )
    ).toBeInTheDocument();

    resolver(destinosPrueba);

    await esperarCatalogo();

    expect(
      screen.queryByRole('status')
    ).not.toBeInTheDocument();
  });

  test('Renderiza los destinos obtenidos desde el servicio', async () => {
    renderizarDestinos();

    const catalogo = await esperarCatalogo();

    expect(
      within(catalogo).getAllByRole('article')
    ).toHaveLength(3);

    expect(
      obtenerDestinos
    ).toHaveBeenCalledTimes(1);
  });

  test('Permite buscar destinos por nombre', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.type(
      screen.getByLabelText('Buscar destino'),
      'Cusco'
    );

    expect(obtenerNombresVisibles()).toEqual([
      'Cusco',
    ]);
  });

  test('Permite buscar destinos por actividad', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.type(
      screen.getByLabelText('Buscar destino'),
      'Machu Picchu'
    );

    expect(obtenerNombresVisibles()).toEqual([
      'Cusco',
    ]);
  });

  test('La busqueda no distingue mayusculas de minusculas', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.type(
      screen.getByLabelText('Buscar destino'),
      'CUSCO'
    );

    expect(obtenerNombresVisibles()).toEqual([
      'Cusco',
    ]);
  });

  test('Permite filtrar destinos por pais', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.selectOptions(
      screen.getByLabelText('País'),
      'Chile'
    );

    expect(obtenerNombresVisibles()).toEqual([
      'San Pedro de Atacama',
    ]);
  });

  test('Ordena los destinos alfabeticamente de forma ascendente', async () => {
    renderizarDestinos();

    await esperarCatalogo();

    expect(obtenerNombresVisibles()).toEqual([
      'Cusco',
      'Río de Janeiro',
      'San Pedro de Atacama',
    ]);
  });

  test('Permite ordenar los destinos de forma descendente', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.selectOptions(
      screen.getByLabelText('Ordenar por'),
      'nombre-desc'
    );

    expect(obtenerNombresVisibles()).toEqual([
      'San Pedro de Atacama',
      'Río de Janeiro',
      'Cusco',
    ]);
  });

  test('Muestra un mensaje cuando no existen coincidencias', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.type(
      screen.getByLabelText('Buscar destino'),
      'Destino inexistente'
    );

    expect(
      screen.getByRole('heading', {
        name: 'No encontramos coincidencias.',
      })
    ).toBeInTheDocument();
  });

  test('Permite limpiar los filtros aplicados', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.selectOptions(
      screen.getByLabelText('País'),
      'Chile'
    );

    await usuario.click(
      screen.getByRole('button', {
        name: 'Limpiar',
      })
    );

    expect(obtenerNombresVisibles()).toHaveLength(3);

    expect(
      screen.getByLabelText('País')
    ).toHaveValue('todos');
  });

  test('Permite agregar un destino a favoritos', async () => {
    const usuario = userEvent.setup();

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Agregar Cusco a favoritos',
      })
    );

    expect(
      screen.getByRole('button', {
        name: 'Quitar Cusco de favoritos',
      })
    ).toHaveAttribute('aria-pressed', 'true');

    expect(
      JSON.parse(
        localStorage.getItem(CLAVE_FAVORITOS)
      )
    ).toEqual([2]);
  });

  test('Permite eliminar un destino de favoritos', async () => {
    const usuario = userEvent.setup();

    localStorage.setItem(
      CLAVE_FAVORITOS,
      JSON.stringify([2])
    );

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Quitar Cusco de favoritos',
      })
    );

    expect(
      screen.getByRole('button', {
        name: 'Agregar Cusco a favoritos',
      })
    ).toHaveAttribute('aria-pressed', 'false');

    expect(
      JSON.parse(
        localStorage.getItem(CLAVE_FAVORITOS)
      )
    ).toEqual([]);
  });

  test('Permite mostrar solamente los destinos favoritos', async () => {
    const usuario = userEvent.setup();

    localStorage.setItem(
      CLAVE_FAVORITOS,
      JSON.stringify([2])
    );

    renderizarDestinos();

    await esperarCatalogo();

    await usuario.click(
      screen.getByRole('button', {
        name: /Mis favoritos/i,
      })
    );

    expect(obtenerNombresVisibles()).toEqual([
      'Cusco',
    ]);
  });

  test('Recupera los favoritos guardados anteriormente', async () => {
    localStorage.setItem(
      CLAVE_FAVORITOS,
      JSON.stringify([1, 3])
    );

    renderizarDestinos();

    await esperarCatalogo();

    expect(
      screen.getByRole('button', {
        name: 'Quitar San Pedro de Atacama de favoritos',
      })
    ).toHaveAttribute('aria-pressed', 'true');

    expect(
      screen.getByRole('button', {
        name: 'Quitar Río de Janeiro de favoritos',
      })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  test('Continua funcionando si los favoritos almacenados son invalidos', async () => {
    localStorage.setItem(
      CLAVE_FAVORITOS,
      'JSON invalido'
    );

    renderizarDestinos();

    await esperarCatalogo();

    expect(obtenerNombresVisibles()).toHaveLength(3);

    expect(
      screen.getByRole('button', {
        name: 'Agregar Cusco a favoritos',
      })
    ).toBeInTheDocument();
  });

  test('Muestra un mensaje cuando falla el servicio REST', async () => {
    obtenerDestinos.mockRejectedValue(
      new Error('Error de conexion')
    );

    renderizarDestinos();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No pudimos cargar los destinos.'
    );

    expect(alerta).toHaveTextContent(
      'Error de conexion'
    );
  });

  test('Detecta una respuesta invalida del servicio REST', async () => {
    obtenerDestinos.mockResolvedValue({
      error: 'Respuesta incorrecta',
    });

    renderizarDestinos();

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'El servicio no entregó una lista válida de destinos.'
    );
  });

  test('Permite reintentar la consulta despues de un error', async () => {
    const usuario = userEvent.setup();

    obtenerDestinos
      .mockRejectedValueOnce(
        new Error('Servicio no disponible')
      )
      .mockResolvedValueOnce(destinosPrueba);

    renderizarDestinos();

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      })
    );

    await esperarCatalogo();

    expect(obtenerNombresVisibles()).toHaveLength(3);

    expect(
      obtenerDestinos
    ).toHaveBeenCalledTimes(2);
  });

  test('Muestra el estado vacio cuando no existen destinos', async () => {
    obtenerDestinos.mockResolvedValue([]);

    renderizarDestinos();

    expect(
      await screen.findByRole('heading', {
        name: 'No encontramos coincidencias.',
      })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.queryByRole('status')
      ).not.toBeInTheDocument();
    });
  });

});
