/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS DE NAVEGACION Y RUTAS
   ========================================= */

import {
  render,
  screen,
  within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import App from '../App';

/* =========================================
   SIMULACION DE PAGINAS DEPENDIENTES DE API
   ========================================= */

jest.mock('../pages/Destinos', () => ({
  __esModule: true,

  default: function DestinosMock() {
    return <h1>Catalogo de prueba</h1>;
  },
}));

jest.mock('../pages/DetalleDestino', () => {
  const {
    useParams,
  } = jest.requireActual('react-router-dom');

  return {
    __esModule: true,

    default: function DetalleDestinoMock() {
      const { id } = useParams();

      return <h1>Detalle del destino {id}</h1>;
    },
  };
});

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Navegacion principal de Horizonte Viajes', () => {

  beforeEach(() => {
    window.history.replaceState(
      null,
      '',
      '/#/'
    );
  });

  test('Renderiza la pagina de inicio', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Una forma simple de explorar.',
      })
    ).toBeInTheDocument();
  });

  test('Muestra la navegacion principal', () => {
    render(<App />);

    const navegacion = screen.getByRole(
      'navigation',
      {
        name: 'Navegación principal',
      }
    );

    expect(
      within(navegacion).getByRole('link', {
        name: 'Inicio',
      })
    ).toBeInTheDocument();

    expect(
      within(navegacion).getByRole('link', {
        name: 'Explorar destinos',
      })
    ).toBeInTheDocument();
  });

  test('Permite navegar desde el inicio al catalogo', async () => {
    const usuario = userEvent.setup();

    render(<App />);

    const navegacion = screen.getByRole(
      'navigation',
      {
        name: 'Navegación principal',
      }
    );

    await usuario.click(
      within(navegacion).getByRole('link', {
        name: 'Explorar destinos',
      })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Catalogo de prueba',
      })
    ).toBeInTheDocument();

    expect(window.location.hash).toBe(
      '#/destinos'
    );
  });

  test('Renderiza una ruta dinamica de detalle', () => {
    window.history.replaceState(
      null,
      '',
      '/#/destinos/3'
    );

    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Detalle del destino 3',
      })
    ).toBeInTheDocument();
  });

  test('Muestra la pagina 404 para una ruta inexistente', () => {
    window.history.replaceState(
      null,
      '',
      '/#/ruta-inexistente'
    );

    render(<App />);

    expect(
      screen.getByText('404', {
        exact: true,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Este camino no aparece en el mapa.',
      })
    ).toBeInTheDocument();
  });

  test('Permite volver al inicio desde la pagina 404', async () => {
    const usuario = userEvent.setup();

    window.history.replaceState(
      null,
      '',
      '/#/ruta-inexistente'
    );

    render(<App />);

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio',
      })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Una forma simple de explorar.',
      })
    ).toBeInTheDocument();
  });

  test('Muestra la informacion del pie de pagina', () => {
    render(<App />);

    const piePagina = screen.getByRole(
      'contentinfo'
    );

    expect(piePagina).toHaveTextContent(
      'Desarrollo Frontend II'
    );

    expect(piePagina).toHaveTextContent(
      'React · REST · GraphQL'
    );

    expect(piePagina).toHaveTextContent(
      'Proyecto académico'
    );
  });

});
