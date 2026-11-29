/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DEL DETALLE DE DESTINOS
   ========================================= */

import {
  render,
  screen,
  within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import {
  MemoryRouter,
  Routes,
  Route,
} from 'react-router-dom';

import DetalleDestino from '../pages/DetalleDestino';

import {
  obtenerDestinoPorId,
} from '../services/destinosService';

/* =========================================
   SIMULACION DEL SERVICIO REST
   ========================================= */

jest.mock('../services/destinosService', () => ({
  obtenerDestinoPorId: jest.fn(),
}));

/* =========================================
   SIMULACION DEL COMPONENTE GRAPHQL
   ========================================= */

jest.mock('../components/ViajesDestino', () => ({
  __esModule: true,

  default: function ViajesDestinoMock({ destinoId }) {
    return (
      <section aria-label="Servicios de viaje simulados">
        <p>Servicios para destino {destinoId}</p>
      </section>
    );
  },
}));

/* =========================================
   DATOS DE PRUEBA
   ========================================= */

const destinoPrueba = {
  id: 1,
  nombre: 'San Pedro de Atacama',
  pais: 'Chile',
  descripcion:
    'Descubre paisajes extraordinarios del desierto.',
  actividad: 'Valle de la Luna',

  actividades: [
    'Tour astronomico',
    'Valle de la Luna',
    'Lagunas altiplanicas',
  ],
};

/* =========================================
   FUNCION AUXILIAR
   ========================================= */

function renderizarDetalle(id = 1) {
  return render(
    <MemoryRouter
      initialEntries={[`/destinos/${id}`]}
    >
      <Routes>
        <Route
          path="/destinos/:id"
          element={<DetalleDestino />}
        />
      </Routes>
    </MemoryRouter>
  );
}

async function esperarDetalle() {
  return screen.findByRole('heading', {
    name: destinoPrueba.nombre,
    level: 1,
  });
}

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Pagina DetalleDestino', () => {

  beforeEach(() => {
    obtenerDestinoPorId.mockReset();

    obtenerDestinoPorId.mockResolvedValue(
      destinoPrueba
    );
  });

  test('Muestra un indicador mientras carga el destino', async () => {
    let resolver;

    obtenerDestinoPorId.mockReturnValue(
      new Promise((resolve) => {
        resolver = resolve;
      })
    );

    renderizarDetalle();

    expect(
      screen.getByRole('status')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Preparando tu próxima aventura.',
      })
    ).toBeInTheDocument();

    resolver(destinoPrueba);

    await esperarDetalle();

    expect(
      screen.queryByRole('status')
    ).not.toBeInTheDocument();
  });

  test('Consulta el destino utilizando el ID de la ruta', async () => {
    renderizarDetalle(1);

    await esperarDetalle();

    expect(
      obtenerDestinoPorId
    ).toHaveBeenCalledWith(
      '1',
      expect.any(AbortSignal)
    );
  });

  test('Muestra correctamente el nombre y descripcion del destino', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'San Pedro de Atacama',
        level: 1,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        destinoPrueba.descripcion
      )
    ).toBeInTheDocument();
  });

  test('Muestra las experiencias turisticas del destino', async () => {
    renderizarDetalle();

    await esperarDetalle();

    const galeria = screen.getByRole('region', {
      name: 'Descubre qué hacer.',
    });

    expect(
      within(galeria).getAllByRole('article')
    ).toHaveLength(3);

    expect(
      within(galeria).getByRole('heading', {
        name: 'Tour astronomico',
      })
    ).toBeInTheDocument();

    expect(
      within(galeria).getByRole('heading', {
        name: 'Valle de la Luna',
      })
    ).toBeInTheDocument();
  });

  test('Entrega el ID numerico al componente de servicios de viaje', async () => {
    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByText(
        'Servicios para destino 1'
      )
    ).toBeInTheDocument();
  });

  test('Muestra el estado vacio cuando no existen actividades', async () => {
    obtenerDestinoPorId.mockResolvedValue({
      ...destinoPrueba,
      actividades: [],
    });

    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByText(
        /Todavía no hay experiencias registradas/i
      )
    ).toBeInTheDocument();
  });

  test('Renderiza actividades entregadas como objetos', async () => {
    obtenerDestinoPorId.mockResolvedValue({
      ...destinoPrueba,

      actividades: [
        {
          nombre: 'Experiencia astronomica',
        },
        {
          titulo: 'Tour por el desierto',
        },
        {
          descripcion: 'Recorrido por lagunas',
        },
      ],
    });

    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getByRole('heading', {
        name: 'Experiencia astronomica',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Tour por el desierto',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Recorrido por lagunas',
      })
    ).toBeInTheDocument();
  });

  test('Muestra un texto alternativo para actividades invalidas', async () => {
    obtenerDestinoPorId.mockResolvedValue({
      ...destinoPrueba,
      actividades: [null, {}],
    });

    renderizarDetalle();

    await esperarDetalle();

    expect(
      screen.getAllByRole('heading', {
        name: 'Experiencia por descubrir',
      })
    ).toHaveLength(2);
  });

  test('Muestra una alerta cuando el destino no existe', async () => {
    obtenerDestinoPorId.mockRejectedValue(
      new Error('Destino no encontrado')
    );

    renderizarDetalle(999);

    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No encontramos este destino.'
    );

    expect(alerta).toHaveTextContent(
      'Destino no encontrado'
    );
  });

  test('Permite volver al catalogo cuando ocurre un error', async () => {
    obtenerDestinoPorId.mockRejectedValue(
      new Error('Destino no encontrado')
    );

    renderizarDetalle(999);

    await screen.findByRole('alert');

    expect(
      screen.getByRole('link', {
        name: 'Volver al catálogo',
      })
    ).toHaveAttribute('href', '/destinos');
  });

  test('Permite recuperar el detalle despues de un error', async () => {
    const usuario = userEvent.setup();

    obtenerDestinoPorId
      .mockRejectedValueOnce(
        new Error('Error de conexion')
      )
      .mockResolvedValueOnce(destinoPrueba);

    renderizarDetalle();

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      })
    );

    await esperarDetalle();

    expect(
      obtenerDestinoPorId
    ).toHaveBeenCalledTimes(2);
  });

  test('Cancela la solicitud pendiente al desmontar el componente', () => {
    obtenerDestinoPorId.mockReturnValue(
      new Promise(() => {})
    );

    const { unmount } = renderizarDetalle();

    const signal =
      obtenerDestinoPorId.mock.calls[0][1];

    expect(signal.aborted).toBe(false);

    unmount();

    expect(signal.aborted).toBe(true);
  });

});
