/* =========================================
   HORIZONTE VIAJES
   DATOS MOCK - SEMANA 6
   ========================================= */

/* =========================================
   VUELOS
   ========================================= */

export const vuelos = [
  {
    id: 'V001',
    destinoId: 1,
    aerolinea: 'LATAM',
    origen: 'Santiago',
    destino: 'Calama',
    fecha: '2027-01-15',
    precio: 89990,
    disponibles: 12,
  },
  {
    id: 'V002',
    destinoId: 2,
    aerolinea: 'LATAM',
    origen: 'Santiago',
    destino: 'Cusco',
    fecha: '2027-02-10',
    precio: 189990,
    disponibles: 8,
  },
  {
    id: 'V003',
    destinoId: 3,
    aerolinea: 'SKY Airline',
    origen: 'Santiago',
    destino: 'Río de Janeiro',
    fecha: '2027-02-20',
    precio: 229990,
    disponibles: 15,
  },
  {
    id: 'V004',
    destinoId: 4,
    aerolinea: 'LATAM',
    origen: 'Santiago',
    destino: 'Buenos Aires',
    fecha: '2027-03-05',
    precio: 119990,
    disponibles: 10,
  },
  {
    id: 'V005',
    destinoId: 5,
    aerolinea: 'Avianca',
    origen: 'Santiago',
    destino: 'Cartagena',
    fecha: '2027-03-18',
    precio: 299990,
    disponibles: 6,
  },
  {
    id: 'V006',
    destinoId: 6,
    aerolinea: 'LATAM',
    origen: 'Santiago',
    destino: 'Cancún',
    fecha: '2027-04-12',
    precio: 389990,
    disponibles: 9,
  },
];

/* =========================================
   HOTELES

   Semana 6:
   Se incorporan fechas de inicio y término
   de disponibilidad según feedback docente.

   Formato de fechas: YYYY-MM-DD
   ========================================= */

export const hoteles = [
  {
    id: 'H001',
    destinoId: 1,
    nombre: 'Hotel Desierto Andino',
    ubicacion: 'San Pedro de Atacama',
    precioNoche: 95000,
    habitacionesDisponibles: 5,
    fechaInicioDisponible: '2027-01-15',
    fechaFinDisponible: '2027-01-25',
  },
  {
    id: 'H002',
    destinoId: 2,
    nombre: 'Hotel Valle Imperial',
    ubicacion: 'Cusco',
    precioNoche: 78000,
    habitacionesDisponibles: 8,
    fechaInicioDisponible: '2027-02-10',
    fechaFinDisponible: '2027-02-20',
  },
  {
    id: 'H003',
    destinoId: 3,
    nombre: 'Hotel Costa Carioca',
    ubicacion: 'Río de Janeiro',
    precioNoche: 120000,
    habitacionesDisponibles: 6,
    fechaInicioDisponible: '2027-02-20',
    fechaFinDisponible: '2027-02-28',
  },
  {
    id: 'H004',
    destinoId: 4,
    nombre: 'Hotel Buenos Aires Centro',
    ubicacion: 'Buenos Aires',
    precioNoche: 85000,
    habitacionesDisponibles: 10,
    fechaInicioDisponible: '2027-03-05',
    fechaFinDisponible: '2027-03-15',
  },
  {
    id: 'H005',
    destinoId: 5,
    nombre: 'Hotel Cartagena Colonial',
    ubicacion: 'Cartagena de Indias',
    precioNoche: 135000,
    habitacionesDisponibles: 4,
    fechaInicioDisponible: '2027-03-18',
    fechaFinDisponible: '2027-03-28',
  },
  {
    id: 'H006',
    destinoId: 6,
    nombre: 'Hotel Riviera Maya',
    ubicacion: 'Cancún',
    precioNoche: 175000,
    habitacionesDisponibles: 7,
    fechaInicioDisponible: '2027-04-12',
    fechaFinDisponible: '2027-04-22',
  },
];
