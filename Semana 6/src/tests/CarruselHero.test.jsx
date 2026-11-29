/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS UNITARIAS DEL CARRUSEL
   ========================================= */

import {
  render,
  screen,
  fireEvent,
  act,
  cleanup,
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';

import CarruselHero from '../components/CarruselHero';

/* =========================================
   FUNCION AUXILIAR DE RENDERIZADO
   ========================================= */

function renderizarCarrusel() {
  return render(
    <MemoryRouter>
      <CarruselHero />
    </MemoryRouter>
  );
}

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Componente CarruselHero', () => {

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('Muestra Atacama como primer destino', () => {
    renderizarCarrusel();

    expect(
      screen.getByRole('heading', {
        name: 'Viaja más allá de lo cotidiano.',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText('SAN PEDRO DE ATACAMA · CHILE')
    ).toBeInTheDocument();
  });

  test('Avanza al siguiente destino', () => {
    renderizarCarrusel();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Destino siguiente',
      })
    );

    expect(
      screen.getByRole('heading', {
        name: 'Cada lugar tiene una historia.',
      })
    ).toBeInTheDocument();
  });

  test('Retrocede al destino anterior de forma circular', () => {
    renderizarCarrusel();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Destino anterior',
      })
    );

    expect(
      screen.getByRole('heading', {
        name: 'El mundo tiene nuevos horizontes.',
      })
    ).toBeInTheDocument();
  });

  test('Permite seleccionar directamente un destino', () => {
    renderizarCarrusel();

    const indicador = screen.getByRole('button', {
      name: 'Mostrar CUSCO · PERÚ',
    });

    fireEvent.click(indicador);

    expect(
      screen.getByText('CUSCO · PERÚ')
    ).toBeInTheDocument();

    expect(indicador).toHaveAttribute(
      'aria-current',
      'true'
    );
  });

  test('Actualiza el enlace segun el destino seleccionado', () => {
    renderizarCarrusel();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Destino siguiente',
      })
    );

    expect(
      screen.getByRole('link', {
        name: 'Descubrir destino',
      })
    ).toHaveAttribute('href', '/destinos/2');
  });

  test('Avanza automaticamente despues de 6500 milisegundos', () => {
    renderizarCarrusel();

    act(() => {
      jest.advanceTimersByTime(6500);
    });

    expect(
      screen.getByText('CUSCO · PERÚ')
    ).toBeInTheDocument();
  });

  test('Pausa el carrusel cuando el cursor esta encima', () => {
    renderizarCarrusel();

    const carrusel = screen.getByRole('region', {
      name: 'Carrusel de destinos turísticos',
    });

    fireEvent.mouseEnter(carrusel);

    act(() => {
      jest.advanceTimersByTime(6500);
    });

    expect(
      screen.getByText('SAN PEDRO DE ATACAMA · CHILE')
    ).toBeInTheDocument();
  });

  test('Reanuda el carrusel cuando el cursor sale', () => {
    renderizarCarrusel();

    const carrusel = screen.getByRole('region', {
      name: 'Carrusel de destinos turísticos',
    });

    fireEvent.mouseEnter(carrusel);

    act(() => {
      jest.advanceTimersByTime(6500);
    });

    fireEvent.mouseLeave(carrusel);

    act(() => {
      jest.advanceTimersByTime(6500);
    });

    expect(
      screen.getByText('CUSCO · PERÚ')
    ).toBeInTheDocument();
  });

  test('Respeta la preferencia de movimiento reducido', () => {
    jest.spyOn(window, 'matchMedia')
      .mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      }));

    renderizarCarrusel();

    act(() => {
      jest.advanceTimersByTime(13000);
    });

    expect(
      screen.getByText('SAN PEDRO DE ATACAMA · CHILE')
    ).toBeInTheDocument();
  });

  test('Regresa al primer destino despues del ultimo', () => {
    renderizarCarrusel();

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Mostrar RÍO DE JANEIRO · BRASIL',
      })
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Destino siguiente',
      })
    );

    expect(
      screen.getByText('SAN PEDRO DE ATACAMA · CHILE')
    ).toBeInTheDocument();
  });

});
