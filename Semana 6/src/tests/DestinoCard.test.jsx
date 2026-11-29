/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS UNITARIAS DE DESTINOCARD
   ========================================= */

import {
  render,
  screen,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import { MemoryRouter } from 'react-router-dom';

import DestinoCard from '../components/DestinoCard';

/* =========================================
   DATOS DE PRUEBA
   ========================================= */

const destinoPrueba = {
  id: 1,
  nombre: 'San Pedro de Atacama',
  pais: 'Chile',
  descripcion: 'Descubre paisajes unicos del desierto.',
  actividad: 'Valle de la Luna',
};

/* =========================================
   FUNCION AUXILIAR DE RENDERIZADO
   ========================================= */

function renderizarDestino(propiedades = {}) {
  const props = {
    destino: destinoPrueba,
    esFavorito: false,
    onToggleFavorito: jest.fn(),
    ...propiedades,
  };

  return {
    ...render(
      <MemoryRouter>
        <DestinoCard {...props} />
      </MemoryRouter>
    ),
    ...props,
  };
}

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Componente DestinoCard', () => {

  test('Muestra el nombre, pais y descripcion del destino', () => {
    renderizarDestino();

    expect(
      screen.getByRole('heading', {
        name: 'San Pedro de Atacama',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText('Chile', { exact: true })
    ).toBeInTheDocument();

    expect(
      screen.getByText(destinoPrueba.descripcion)
    ).toBeInTheDocument();
  });

  test('Muestra la actividad principal del destino', () => {
    renderizarDestino();

    expect(
      screen.getByText('Valle de la Luna')
    ).toBeInTheDocument();
  });

  test('Muestra un texto alternativo cuando no existe actividad', () => {
    renderizarDestino({
      destino: {
        ...destinoPrueba,
        actividad: '',
      },
    });

    expect(
      screen.getByText('Experiencias únicas')
    ).toBeInTheDocument();
  });

  test('Muestra una imagen con texto alternativo accesible', () => {
    renderizarDestino();

    expect(
      screen.getByRole('img', {
        name: 'Vista turística de San Pedro de Atacama, Chile',
      })
    ).toBeInTheDocument();
  });

  test('Genera el enlace correcto al detalle del destino', () => {
    renderizarDestino();

    expect(
      screen.getByRole('link', {
        name: 'Descubrir San Pedro de Atacama',
      })
    ).toHaveAttribute('href', '/destinos/1');
  });

  test('El destino inicialmente no esta marcado como favorito', () => {
    renderizarDestino();

    const boton = screen.getByRole('button', {
      name: 'Agregar San Pedro de Atacama a favoritos',
    });

    expect(boton).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  test('Muestra correctamente un destino marcado como favorito', () => {
    renderizarDestino({
      esFavorito: true,
    });

    const boton = screen.getByRole('button', {
      name: 'Quitar San Pedro de Atacama de favoritos',
    });

    expect(boton).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    expect(boton).toHaveClass('activo');
  });

  test('Ejecuta la funcion de favoritos con el ID correcto', async () => {
    const usuario = userEvent.setup();

    const onToggleFavorito = jest.fn();

    renderizarDestino({
      onToggleFavorito,
    });

    await usuario.click(
      screen.getByRole('button', {
        name: 'Agregar San Pedro de Atacama a favoritos',
      })
    );

    expect(onToggleFavorito).toHaveBeenCalledTimes(1);

    expect(onToggleFavorito).toHaveBeenCalledWith(1);
  });

  test('Permite solicitar la eliminacion de un favorito', async () => {
    const usuario = userEvent.setup();

    const onToggleFavorito = jest.fn();

    renderizarDestino({
      esFavorito: true,
      onToggleFavorito,
    });

    await usuario.click(
      screen.getByRole('button', {
        name: 'Quitar San Pedro de Atacama de favoritos',
      })
    );

    expect(onToggleFavorito).toHaveBeenCalledWith(1);
  });

  test('Renderiza el destino aunque no tenga imagen asociada', () => {
    renderizarDestino({
      destino: {
        ...destinoPrueba,
        id: 999,
      },
    });

    expect(
      screen.getByRole('heading', {
        name: destinoPrueba.nombre,
      })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('img', {
        name: /Vista turística/i,
      })
    ).not.toBeInTheDocument();
  });

});
