/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   VALIDACION DEL ENTORNO DE PRUEBAS
   ========================================= */

import { useState } from 'react';

import {
  render,
  screen,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

/* Componente para validar el entorno */

function ComponentePrueba() {
  const [contador, setContador] = useState(0);

  return (
    <section>
      <h1>Horizonte Viajes</h1>

      <p>Semana 6 - Pruebas unitarias</p>

      <p>Contador: {contador}</p>

      <button
        type="button"
        onClick={() => setContador(contador + 1)}
      >
        Incrementar
      </button>
    </section>
  );
}

/* =========================================
   CASOS DE PRUEBA
   ========================================= */

describe('Configuracion del entorno de pruebas', () => {

  test('Jest ejecuta correctamente una prueba basica', () => {
    expect(2 + 3).toBe(5);
  });

  test('React renderiza correctamente un componente', () => {
    render(<ComponentePrueba />);

    expect(
      screen.getByRole('heading', {
        name: 'Horizonte Viajes',
      })
    ).toBeInTheDocument();
  });

  test('Se muestra la descripcion de Semana 6', () => {
    render(<ComponentePrueba />);

    expect(
      screen.getByText('Semana 6 - Pruebas unitarias')
    ).toBeInTheDocument();
  });

  test('El estado inicial del contador es cero', () => {
    render(<ComponentePrueba />);

    expect(
      screen.getByText('Contador: 0')
    ).toBeInTheDocument();
  });

  test('El contador se actualiza al presionar el boton', async () => {
    const usuario = userEvent.setup();

    render(<ComponentePrueba />);

    const boton = screen.getByRole('button', {
      name: 'Incrementar',
    });

    await usuario.click(boton);

    expect(
      screen.getByText('Contador: 1')
    ).toBeInTheDocument();
  });

});
