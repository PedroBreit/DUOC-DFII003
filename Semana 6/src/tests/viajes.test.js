/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DE DATOS MOCK DE VIAJES
   ========================================= */

import {
  vuelos,
  hoteles,
} from '../mocks/viajes';

/* =========================================
   VALIDACION DE FECHAS ISO
   ========================================= */

function esFechaValida(valor) {
  if (
    typeof valor !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(valor)
  ) {
    return false;
  }

  const fecha = new Date(`${valor}T00:00:00Z`);

  return (
    !Number.isNaN(fecha.getTime()) &&
    fecha.toISOString().slice(0, 10) === valor
  );
}

/* =========================================
   PRUEBAS DE VUELOS
   ========================================= */

describe('Datos mock de vuelos', () => {

  test('Contiene seis vuelos registrados', () => {
    expect(vuelos).toHaveLength(6);
  });

  test('Todos los vuelos poseen identificadores unicos', () => {
    const identificadores = vuelos.map(
      (vuelo) => vuelo.id
    );

    expect(
      new Set(identificadores).size
    ).toBe(vuelos.length);
  });

  test('Todos los vuelos tienen un precio positivo', () => {
    vuelos.forEach((vuelo) => {
      expect(vuelo.precio).toBeGreaterThan(0);
    });
  });

  test('Los vuelos poseen fechas validas', () => {
    vuelos.forEach((vuelo) => {
      expect(esFechaValida(vuelo.fecha)).toBe(true);
    });
  });

  test('La cantidad de asientos disponibles no es negativa', () => {
    vuelos.forEach((vuelo) => {
      expect(
        Number.isInteger(vuelo.disponibles)
      ).toBe(true);

      expect(
        vuelo.disponibles
      ).toBeGreaterThanOrEqual(0);
    });
  });

});

/* =========================================
   PRUEBAS DE HOTELES
   ========================================= */

describe('Datos mock de hoteles', () => {

  test('Contiene seis alojamientos registrados', () => {
    expect(hoteles).toHaveLength(6);
  });

  test('Todos los hoteles poseen identificadores unicos', () => {
    const identificadores = hoteles.map(
      (hotel) => hotel.id
    );

    expect(
      new Set(identificadores).size
    ).toBe(hoteles.length);
  });

  test('Todos los hoteles tienen un precio por noche positivo', () => {
    hoteles.forEach((hotel) => {
      expect(
        hotel.precioNoche
      ).toBeGreaterThan(0);
    });
  });

  test('Las habitaciones disponibles no son negativas', () => {
    hoteles.forEach((hotel) => {
      expect(
        Number.isInteger(hotel.habitacionesDisponibles)
      ).toBe(true);

      expect(
        hotel.habitacionesDisponibles
      ).toBeGreaterThanOrEqual(0);
    });
  });

});

/* =========================================
   SEMANA 6 - FEEDBACK DEL DOCENTE
   PRUEBAS DE PERIODOS DE DISPONIBILIDAD
   ========================================= */

describe('Periodos de disponibilidad de alojamientos', () => {

  test('Todos los hoteles tienen fecha de inicio y termino', () => {
    hoteles.forEach((hotel) => {
      expect(
        hotel.fechaInicioDisponible
      ).toBeDefined();

      expect(
        hotel.fechaFinDisponible
      ).toBeDefined();
    });
  });

  test('Las fechas de disponibilidad tienen formato ISO valido', () => {
    hoteles.forEach((hotel) => {
      expect(
        esFechaValida(hotel.fechaInicioDisponible)
      ).toBe(true);

      expect(
        esFechaValida(hotel.fechaFinDisponible)
      ).toBe(true);
    });
  });

  test('La fecha de termino es posterior a la fecha de inicio', () => {
    hoteles.forEach((hotel) => {
      const inicio = new Date(
        hotel.fechaInicioDisponible
      );

      const termino = new Date(
        hotel.fechaFinDisponible
      );

      expect(
        termino.getTime()
      ).toBeGreaterThan(inicio.getTime());
    });
  });

  test('Cada hotel tiene un vuelo asociado al mismo destino', () => {
    hoteles.forEach((hotel) => {
      const vuelo = vuelos.find(
        (item) => item.destinoId === hotel.destinoId
      );

      expect(vuelo).toBeDefined();
    });
  });

  test('La fecha del vuelo coincide con el periodo del alojamiento', () => {
    hoteles.forEach((hotel) => {
      const vuelo = vuelos.find(
        (item) => item.destinoId === hotel.destinoId
      );

      expect(vuelo).toBeDefined();

      const fechaVuelo = new Date(vuelo.fecha);

      const inicio = new Date(
        hotel.fechaInicioDisponible
      );

      const termino = new Date(
        hotel.fechaFinDisponible
      );

      expect(
        fechaVuelo.getTime()
      ).toBeGreaterThanOrEqual(inicio.getTime());

      expect(
        fechaVuelo.getTime()
      ).toBeLessThanOrEqual(termino.getTime());
    });
  });

  test('El hotel de Atacama tiene el periodo esperado', () => {
    const hotel = hoteles.find(
      (item) => item.destinoId === 1
    );

    expect(hotel).toBeDefined();

    expect(
      hotel.fechaInicioDisponible
    ).toBe('2027-01-15');

    expect(
      hotel.fechaFinDisponible
    ).toBe('2027-01-25');
  });

});
