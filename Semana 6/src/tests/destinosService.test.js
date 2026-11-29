/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DEL SERVICIO REST
   ========================================= */

import {
  obtenerDestinos,
  obtenerDestinoPorId,
} from '../services/destinosService';

/* =========================================
   DATOS SIMULADOS
   ========================================= */

const API_URL =
  '/DUOC-DFII003/semana-06/api/destinos';

const destinosPrueba = [
  {
    id: 1,
    nombre: 'San Pedro de Atacama',
    pais: 'Chile',
    descripcion: 'Paisajes del desierto.',
    actividad: 'Valle de la Luna',
  },
  {
    id: 2,
    nombre: 'Cusco',
    pais: 'Perú',
    descripcion: 'Historia y cultura.',
    actividad: 'Machu Picchu',
  },
];

const fetchOriginal = globalThis.fetch;

/* =========================================
   SIMULACION DE RESPUESTAS HTTP
   ========================================= */

function respuestaExitosa(datos) {
  return {
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue(datos),
  };
}

function respuestaError(status) {
  return {
    ok: false,
    status,
    json: jest.fn(),
  };
}

/* =========================================
   CONFIGURACION DE PRUEBAS
   ========================================= */

beforeEach(() => {
  globalThis.fetch = jest.fn();
});

afterEach(() => {
  if (fetchOriginal === undefined) {
    delete globalThis.fetch;
  } else {
    globalThis.fetch = fetchOriginal;
  }
});

/* =========================================
   CONSULTA DEL CATALOGO
   ========================================= */

describe('Servicio REST - obtenerDestinos', () => {

  test('Obtiene correctamente el listado de destinos', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba)
    );

    const resultado = await obtenerDestinos();

    expect(resultado).toEqual(destinosPrueba);
  });

  test('Utiliza la URL REST correspondiente a Semana 6', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba)
    );

    await obtenerDestinos();

    expect(globalThis.fetch).toHaveBeenCalledWith(
      API_URL,
      {
        signal: undefined,
      }
    );
  });

  test('Devuelve un arreglo vacio cuando no existen destinos', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa([])
    );

    const resultado = await obtenerDestinos();

    expect(resultado).toEqual([]);
  });

  test('Maneja un error HTTP 500', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaError(500)
    );

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      'Error del servidor: HTTP 500'
    );
  });

  test('Maneja un error HTTP 503', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaError(503)
    );

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      'Error del servidor: HTTP 503'
    );
  });

  test('Propaga un error de conexion', async () => {
    globalThis.fetch.mockRejectedValue(
      new Error('Error de conexion')
    );

    await expect(
      obtenerDestinos()
    ).rejects.toThrow(
      'Error de conexion'
    );
  });

  test('Envia la senal de cancelacion de la solicitud', async () => {
    const controller = new AbortController();

    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba)
    );

    await obtenerDestinos(controller.signal);

    expect(globalThis.fetch).toHaveBeenCalledWith(
      API_URL,
      {
        signal: controller.signal,
      }
    );
  });

});

/* =========================================
   CONSULTA DE UN DESTINO ESPECIFICO
   ========================================= */

describe('Servicio REST - obtenerDestinoPorId', () => {

  test('Obtiene correctamente un destino por su ID', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba[0])
    );

    const resultado =
      await obtenerDestinoPorId(1);

    expect(resultado).toEqual(
      destinosPrueba[0]
    );
  });

  test('Construye correctamente la URL del destino', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba[1])
    );

    await obtenerDestinoPorId(2);

    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_URL}/2`,
      {
        signal: undefined,
      }
    );
  });

  test('Maneja un destino inexistente con HTTP 404', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaError(404)
    );

    await expect(
      obtenerDestinoPorId(999)
    ).rejects.toThrow(
      'Destino no encontrado'
    );
  });

  test('Maneja errores internos del servidor', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaError(500)
    );

    await expect(
      obtenerDestinoPorId(1)
    ).rejects.toThrow(
      'Error del servidor: HTTP 500'
    );
  });

  test('Codifica correctamente identificadores especiales', async () => {
    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba[0])
    );

    await obtenerDestinoPorId('1/2');

    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_URL}/1%2F2`,
      {
        signal: undefined,
      }
    );
  });

  test('Entrega la senal AbortSignal a fetch', async () => {
    const controller = new AbortController();

    globalThis.fetch.mockResolvedValue(
      respuestaExitosa(destinosPrueba[0])
    );

    await obtenerDestinoPorId(
      1,
      controller.signal
    );

    expect(globalThis.fetch).toHaveBeenCalledWith(
      `${API_URL}/1`,
      {
        signal: controller.signal,
      }
    );
  });

  test('Propaga errores de cancelacion de solicitudes', async () => {
    const controller = new AbortController();

    controller.abort();

    const error = new DOMException(
      'Solicitud cancelada',
      'AbortError'
    );

    globalThis.fetch.mockRejectedValue(error);

    await expect(
      obtenerDestinoPorId(
        1,
        controller.signal
      )
    ).rejects.toMatchObject({
      name: 'AbortError',
    });
  });

  test('Propaga errores de respuestas JSON invalidas', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      status: 200,

      json: jest.fn().mockRejectedValue(
        new SyntaxError('JSON invalido')
      ),
    });

    await expect(
      obtenerDestinoPorId(1)
    ).rejects.toThrow('JSON invalido');
  });

});
