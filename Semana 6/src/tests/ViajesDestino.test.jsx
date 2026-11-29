/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS GRAPHQL CON APOLLO CLIENT
   ========================================= */

import {
  render,
  screen,
  within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { gql } from '@apollo/client';

import {
  MockedProvider,
} from '@apollo/client/testing/react';

import ViajesDestino from '../components/ViajesDestino';

import {
  vuelos,
  hoteles,
} from '../mocks/viajes';

/* =========================================
   CONSULTAS GRAPHQL
   ========================================= */

const GET_FLIGHTS = gql`
  query GetFlightsByDestination($destinoId: Int!) {
    vuelos(destinoId: $destinoId) {
      id
      aerolinea
      origen
      destino
      fecha
      precio
      disponibles
    }
  }
`;

const GET_HOTELS = gql`
  query GetHotelsByDestination($destinoId: Int!) {
    hoteles(destinoId: $destinoId) {
      id
      nombre
      ubicacion
      precioNoche
      habitacionesDisponibles
      fechaInicioDisponible
      fechaFinDisponible
    }
  }
`;

/* =========================================
   DATOS DE PRUEBA
   ========================================= */

const vueloPrueba = {
  ...vuelos.find(
    (vuelo) => vuelo.destinoId === 1
  ),
  __typename: 'Vuelo',
};

const hotelPrueba = {
  ...hoteles.find(
    (hotel) => hotel.destinoId === 1
  ),
  __typename: 'Hotel',
};

/* =========================================
   RESPUESTAS GRAPHQL SIMULADAS
   ========================================= */

function mockVuelos(
  datos = [vueloPrueba],
  destinoId = 1,
  delay = 10
) {
  return {
    request: {
      query: GET_FLIGHTS,
      variables: { destinoId },
    },

    delay,

    result: {
      data: {
        vuelos: datos,
      },
    },
  };
}

function mockHoteles(
  datos = [hotelPrueba],
  destinoId = 1,
  delay = 10
) {
  return {
    request: {
      query: GET_HOTELS,
      variables: { destinoId },
    },

    delay,

    result: {
      data: {
        hoteles: datos,
      },
    },
  };
}

function mockErrorVuelos() {
  return {
    request: {
      query: GET_FLIGHTS,
      variables: {
        destinoId: 1,
      },
    },

    delay: 10,

    error: new Error(
      'Error al consultar vuelos'
    ),
  };
}

function mockErrorHoteles() {
  return {
    request: {
      query: GET_HOTELS,
      variables: {
        destinoId: 1,
      },
    },

    delay: 10,

    error: new Error(
      'Error al consultar hoteles'
    ),
  };
}

/* =========================================
   FUNCIONES AUXILIARES
   ========================================= */

function renderizarViajes(
  mocks = [
    mockVuelos(),
    mockHoteles(),
  ],
  destinoId = 1
) {
  return render(
    <MockedProvider mocks={mocks}>
      <ViajesDestino destinoId={destinoId} />
    </MockedProvider>
  );
}

async function abrirHoteles(usuario) {
  await usuario.click(
    screen.getByRole('button', {
      name: /Hoteles/i,
    })
  );
}

async function esperarVuelo() {
  return screen.findByRole('heading', {
    name: vueloPrueba.aerolinea,
  });
}

async function esperarHotel() {
  return screen.findByRole('heading', {
    name: hotelPrueba.nombre,
  });
}

/* =========================================
   PRUEBAS GENERALES
   ========================================= */

describe('ViajesDestino - consultas GraphQL', () => {

  test('Renderiza el encabezado de servicios de viaje', async () => {
    renderizarViajes();

    expect(
      screen.getByRole('heading', {
        name: 'Todo listo para explorar.',
      })
    ).toBeInTheDocument();

    await esperarVuelo();
  });

  test('Muestra la pestana Vuelos como seleccion inicial', async () => {
    renderizarViajes();

    expect(
      screen.getByRole('button', {
        name: /Vuelos/i,
      })
    ).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await esperarVuelo();
  });

  test('Muestra un indicador durante la consulta GraphQL', async () => {
    renderizarViajes([
      mockVuelos([vueloPrueba], 1, 100),
      mockHoteles(),
    ]);

    expect(
      screen.getByRole('status')
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Consultando vuelos disponibles...'
      )
    ).toBeInTheDocument();

    await esperarVuelo();

    expect(
      screen.queryByRole('status')
    ).not.toBeInTheDocument();
  });

});

/* =========================================
   PRUEBAS DE VUELOS
   ========================================= */

describe('ViajesDestino - vuelos', () => {

  test('Muestra los vuelos obtenidos mediante GraphQL', async () => {
    renderizarViajes();

    expect(
      await esperarVuelo()
    ).toBeInTheDocument();

    expect(
      screen.getByText('Santiago', {
        exact: true,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText('Calama', {
        exact: true,
      })
    ).toBeInTheDocument();
  });

  test('Muestra correctamente la fecha del vuelo', async () => {
    renderizarViajes();

    await esperarVuelo();

    expect(
      screen.getByText(
        '15 de enero de 2027'
      )
    ).toBeInTheDocument();
  });

  test('Muestra el precio del vuelo en pesos chilenos', async () => {
    renderizarViajes();

    await esperarVuelo();

    const precio = new Intl.NumberFormat(
      'es-CL',
      {
        style: 'currency',
        currency: 'CLP',
        maximumFractionDigits: 0,
      }
    ).format(vueloPrueba.precio);

    expect(
      screen.getByText(precio)
    ).toBeInTheDocument();
  });

  test('Muestra la cantidad de asientos disponibles', async () => {
    renderizarViajes();

    await esperarVuelo();

    expect(
      screen.getByText(
        '12 asientos disponibles'
      )
    ).toBeInTheDocument();
  });

  test('Muestra correctamente un solo asiento disponible', async () => {
    renderizarViajes([
      mockVuelos([
        {
          ...vueloPrueba,
          disponibles: 1,
        },
      ]),
      mockHoteles(),
    ]);

    await esperarVuelo();

    expect(
      screen.getByText(
        '1 asiento disponible'
      )
    ).toBeInTheDocument();
  });

  test('Muestra el estado sin disponibilidad para vuelos agotados', async () => {
    renderizarViajes([
      mockVuelos([
        {
          ...vueloPrueba,
          disponibles: 0,
        },
      ]),
      mockHoteles(),
    ]);

    await esperarVuelo();

    expect(
      screen.getByText(
        'Sin disponibilidad'
      )
    ).toBeInTheDocument();
  });

  test('Muestra un mensaje cuando no hay vuelos', async () => {
    renderizarViajes([
      mockVuelos([]),
      mockHoteles(),
    ]);

    expect(
      await screen.findByRole('heading', {
        name: 'Sin resultados por ahora.',
      })
    ).toBeInTheDocument();
  });

  test('Muestra una alerta cuando falla la consulta de vuelos', async () => {
    renderizarViajes([
      mockErrorVuelos(),
      mockHoteles(),
    ]);

    const alerta =
      await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No pudimos cargar los vuelos.'
    );

    expect(alerta).toHaveTextContent(
      'Error al consultar vuelos'
    );
  });

  test('Permite recuperar la consulta de vuelos mediante reintento', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockErrorVuelos(),
      mockHoteles(),
      mockVuelos(),
    ]);

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      })
    );

    expect(
      await esperarVuelo()
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });

});

/* =========================================
   PRUEBAS DE ALOJAMIENTOS
   ========================================= */

describe('ViajesDestino - alojamientos', () => {

  test('Permite cambiar de la pestana Vuelos a Hoteles', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await esperarVuelo();

    await abrirHoteles(usuario);

    expect(
      screen.getByRole('button', {
        name: /Hoteles/i,
      })
    ).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    expect(
      screen.getByRole('button', {
        name: /Vuelos/i,
      })
    ).toHaveAttribute(
      'aria-pressed',
      'false'
    );

    await esperarHotel();
  });

  test('Muestra el alojamiento obtenido mediante GraphQL', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    expect(
      await esperarHotel()
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'San Pedro de Atacama',
        { exact: true }
      )
    ).toBeInTheDocument();
  });

  test('Muestra el precio por noche del alojamiento', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    const precio = new Intl.NumberFormat(
      'es-CL',
      {
        style: 'currency',
        currency: 'CLP',
        maximumFractionDigits: 0,
      }
    ).format(hotelPrueba.precioNoche);

    expect(
      screen.getByText(precio)
    ).toBeInTheDocument();

    expect(
      screen.getByText('POR NOCHE')
    ).toBeInTheDocument();
  });

  test('Muestra la cantidad de habitaciones disponibles', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        '5 habitaciones disponibles'
      )
    ).toBeInTheDocument();
  });

  test('Muestra una sola habitacion disponible', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),

      mockHoteles([
        {
          ...hotelPrueba,
          habitacionesDisponibles: 1,
        },
      ]),
    ]);

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        '1 habitación disponible'
      )
    ).toBeInTheDocument();
  });

  test('Muestra un alojamiento sin habitaciones disponibles', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),

      mockHoteles([
        {
          ...hotelPrueba,
          habitacionesDisponibles: 0,
        },
      ]),
    ]);

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        'Sin disponibilidad'
      )
    ).toBeInTheDocument();
  });

});

/* =========================================
   SEMANA 6 - CORRECCION FEEDBACK DOCENTE
   PERIODOS DE DISPONIBILIDAD
   ========================================= */

describe('ViajesDestino - fechas de alojamiento', () => {

  test('Muestra el encabezado del periodo de disponibilidad', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        'Período de disponibilidad'
      )
    ).toBeInTheDocument();
  });

  test('Muestra la fecha inicial de disponibilidad', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        '15 de enero de 2027'
      )
    ).toBeInTheDocument();
  });

  test('Muestra la fecha final de disponibilidad', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getByText(
        '25 de enero de 2027'
      )
    ).toBeInTheDocument();
  });

  test('Utiliza etiquetas semanticas time para las fechas', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await abrirHoteles(usuario);

    await esperarHotel();

    const inicio = screen.getByText(
      '15 de enero de 2027'
    );

    const termino = screen.getByText(
      '25 de enero de 2027'
    );

    expect(inicio.tagName).toBe('TIME');

    expect(termino.tagName).toBe('TIME');

    expect(inicio).toHaveAttribute(
      'datetime',
      '2027-01-15'
    );

    expect(termino).toHaveAttribute(
      'datetime',
      '2027-01-25'
    );
  });

  test('Muestra un texto alternativo cuando las fechas no existen', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),

      mockHoteles([
        {
          ...hotelPrueba,
          fechaInicioDisponible: null,
          fechaFinDisponible: null,
        },
      ]),
    ]);

    await abrirHoteles(usuario);

    await esperarHotel();

    expect(
      screen.getAllByText(
        'Fecha por confirmar'
      )
    ).toHaveLength(2);
  });

  test('Muestra las fechas correspondientes a otro destino', async () => {
    const usuario = userEvent.setup();

    const vueloCusco = {
      ...vuelos.find(
        (item) => item.destinoId === 2
      ),
      __typename: 'Vuelo',
    };

    const hotelCusco = {
      ...hoteles.find(
        (item) => item.destinoId === 2
      ),
      __typename: 'Hotel',
    };

    renderizarViajes([
      mockVuelos([vueloCusco], 2),
      mockHoteles([hotelCusco], 2),
    ], 2);

    await abrirHoteles(usuario);

    expect(
      await screen.findByRole('heading', {
        name: 'Hotel Valle Imperial',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        '10 de febrero de 2027'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        '20 de febrero de 2027'
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByText(
        'Hotel Desierto Andino'
      )
    ).not.toBeInTheDocument();
  });

});

/* =========================================
   ESTADOS DE ERROR Y REINTENTOS
   ========================================= */

describe('ViajesDestino - errores de alojamientos', () => {

  test('Muestra un indicador mientras carga los hoteles', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),
      mockHoteles([hotelPrueba], 1, 300),
    ]);

    await abrirHoteles(usuario);

    expect(
      screen.getByRole('status')
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Consultando hoteles disponibles...'
      )
    ).toBeInTheDocument();

    await esperarHotel();
  });

  test('Muestra un mensaje cuando no existen alojamientos', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),
      mockHoteles([]),
    ]);

    await abrirHoteles(usuario);

    expect(
      await screen.findByRole('heading', {
        name: 'Sin resultados por ahora.',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /No hay hoteles registrados/i
      )
    ).toBeInTheDocument();
  });

  test('Muestra una alerta cuando falla la consulta de hoteles', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),
      mockErrorHoteles(),
    ]);

    await abrirHoteles(usuario);

    const alerta =
      await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      'No pudimos cargar los hoteles.'
    );

    expect(alerta).toHaveTextContent(
      'Error al consultar hoteles'
    );
  });

  test('Permite recuperar la consulta de hoteles mediante reintento', async () => {
    const usuario = userEvent.setup();

    renderizarViajes([
      mockVuelos(),
      mockErrorHoteles(),
      mockHoteles(),
    ]);

    await abrirHoteles(usuario);

    await screen.findByRole('alert');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      })
    );

    expect(
      await esperarHotel()
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });

  test('Permite regresar desde Hoteles a Vuelos', async () => {
    const usuario = userEvent.setup();

    renderizarViajes();

    await esperarVuelo();

    await abrirHoteles(usuario);

    await esperarHotel();

    await usuario.click(
      screen.getByRole('button', {
        name: /Vuelos/i,
      })
    );

    expect(
      await esperarVuelo()
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', {
        name: hotelPrueba.nombre,
      })
    ).not.toBeInTheDocument();
  });

  test('Muestra la nota sobre datos simulados con fines academicos', async () => {
    renderizarViajes();

    await esperarVuelo();

    const seccion = screen.getByRole('region', {
      name: 'Todo listo para explorar.',
    });

    expect(
      within(seccion).getByText(
        /Información simulada con fines académicos/i
      )
    ).toBeInTheDocument();
  });

});
