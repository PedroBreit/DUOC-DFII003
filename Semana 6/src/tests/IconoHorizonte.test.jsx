/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   PRUEBAS UNITARIAS DE ICONOHORIZONTE
   ========================================= */

import {
  render,
  screen,
} from '@testing-library/react';

import IconoHorizonte from '../components/IconoHorizonte';

describe('Componente IconoHorizonte', () => {

  test.each([
    'destino',
    'vuelo',
    'hotel',
    'experiencia',
    'aventura',
    'favorito',
    'busqueda',
    'reserva',
    'equipaje',
    'playa',
    'ruta',
    'crucero',
  ])('Renderiza correctamente el icono %s', (nombre) => {
    const { container } = render(
      <IconoHorizonte nombre={nombre} />
    );

    const imagen = container.querySelector('img');

    expect(imagen).toBeInTheDocument();

    expect(imagen).toHaveAttribute('src');

    expect(imagen).toHaveClass(
      'icono-horizonte'
    );
  });

  test('No renderiza iconos desconocidos', () => {
    const { container } = render(
      <IconoHorizonte nombre="inexistente" />
    );

    expect(
      container.querySelector('img')
    ).not.toBeInTheDocument();
  });

  test('Utiliza un tamaño predeterminado de 32 pixeles', () => {
    const { container } = render(
      <IconoHorizonte nombre="hotel" />
    );

    const imagen = container.querySelector('img');

    expect(imagen).toHaveAttribute('width', '32');

    expect(imagen).toHaveAttribute('height', '32');
  });

  test('Permite personalizar las dimensiones del icono', () => {
    const { container } = render(
      <IconoHorizonte
        nombre="vuelo"
        tamaño={48}
      />
    );

    const imagen = container.querySelector('img');

    expect(imagen).toHaveAttribute('width', '48');

    expect(imagen).toHaveAttribute('height', '48');
  });

  test('Permite agregar una clase CSS personalizada', () => {
    const { container } = render(
      <IconoHorizonte
        nombre="hotel"
        className="icono-personalizado"
      />
    );

    expect(
      container.querySelector('img')
    ).toHaveClass('icono-personalizado');
  });

  test('Oculta los iconos decorativos de lectores de pantalla', () => {
    const { container } = render(
      <IconoHorizonte nombre="destino" />
    );

    const imagen = container.querySelector('img');

    expect(imagen).toHaveAttribute('alt', '');

    expect(imagen).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  test('Permite utilizar textos alternativos accesibles', () => {
    render(
      <IconoHorizonte
        nombre="hotel"
        alt="Alojamiento turistico"
      />
    );

    const imagen = screen.getByRole('img', {
      name: 'Alojamiento turistico',
    });

    expect(imagen).toBeInTheDocument();

    expect(imagen).not.toHaveAttribute(
      'aria-hidden'
    );
  });

});
