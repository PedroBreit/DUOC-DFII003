/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   CONFIGURACION DEL ENTORNO DE PRUEBAS
   ========================================= */

import '@testing-library/jest-dom';

import {
  TextEncoder,
  TextDecoder,
} from 'node:util';

/* Compatibilidad con React Router */

if (!globalThis.TextEncoder) {
  globalThis.TextEncoder = TextEncoder;
}

if (!globalThis.TextDecoder) {
  globalThis.TextDecoder = TextDecoder;
}

/* Simulacion de matchMedia */

Object.defineProperty(window, 'matchMedia', {
  writable: true,

  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

/* Simulacion del desplazamiento del navegador */

window.scrollTo = jest.fn();

/* Limpiar almacenamiento entre pruebas */

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});
