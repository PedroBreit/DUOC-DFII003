/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS UNITARIAS DE ICONOFLECHA
   ========================================= */

import {
  render,
} from '@testing-library/react';

import IconoFlecha from '../components/IconoFlecha';

describe('Componente IconoFlecha', () => {

  test('Renderiza una flecha SVG con valores predeterminados', () => {
    const { container } = render(
      <IconoFlecha />
    );

    const icono = container.querySelector('svg');

    expect(icono).toBeInTheDocument();

    expect(icono).toHaveAttribute('width', '20');

    expect(icono).toHaveAttribute('height', '20');

    expect(icono).toHaveClass(
      'icono-flecha-derecha'
    );
  });

  test.each([
    'derecha',
    'izquierda',
    'arriba',
    'abajo',
    'siguiente',
    'anterior',
  ])('Renderiza la direccion %s', (direccion) => {
    const { container } = render(
      <IconoFlecha direccion={direccion} />
    );

    const icono = container.querySelector('svg');

    expect(icono).toHaveClass(
      `icono-flecha-${direccion}`
    );

    expect(
      icono.querySelector('path')
    ).toHaveAttribute('d');
  });

  test('Permite personalizar el tamaño del icono', () => {
    const { container } = render(
      <IconoFlecha tamaño={32} />
    );

    const icono = container.querySelector('svg');

    expect(icono).toHaveAttribute('width', '32');

    expect(icono).toHaveAttribute('height', '32');
  });

  test('Permite incorporar una clase CSS personalizada', () => {
    const { container } = render(
      <IconoFlecha className="flecha-personalizada" />
    );

    expect(
      container.querySelector('svg')
    ).toHaveClass('flecha-personalizada');
  });

  test('Utiliza la flecha derecha ante una direccion desconocida', () => {
    const { container } = render(
      <IconoFlecha direccion="desconocida" />
    );

    expect(
      container.querySelector('path')
    ).toHaveAttribute(
      'd',
      'M5 12h14m-6-6 6 6-6 6'
    );
  });

  test('Mantiene el icono decorativo oculto para lectores de pantalla', () => {
    const { container } = render(
      <IconoFlecha />
    );

    const icono = container.querySelector('svg');

    expect(icono).toHaveAttribute(
      'aria-hidden',
      'true'
    );

    expect(icono).toHaveAttribute(
      'focusable',
      'false'
    );
  });

});
