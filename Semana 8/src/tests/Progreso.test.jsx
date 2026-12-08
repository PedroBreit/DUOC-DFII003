import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Progreso from '../components/Progreso';
const mostrar = (completados) => render(<MemoryRouter><Progreso completados={completados}/></MemoryRouter>);
test('calcula progreso, minutos y calorías a partir de rutinas únicas', () => {
  mostrar(['2','3','6','6','999']);
  expect(screen.getByText('25%')).toBeInTheDocument();
  expect(screen.getByText('3 de 12')).toBeInTheDocument();
  expect(screen.getByText('Tiempo estimado').parentElement).toHaveTextContent('85 min');
  expect(screen.getByText('Calorías estimadas').parentElement).toHaveTextContent('580 kcal');
  expect(screen.getByRole('progressbar', {name:'Movilidad'})).toHaveAttribute('aria-valuenow','2');
  expect(screen.getByRole('link', {name:/yoga y movilidad/i})).toHaveAttribute('href','/entrenamientos/3');
});
test('presenta estado vacío y acceso al catálogo', () => {
  mostrar([]);
  expect(screen.getByText('0%')).toBeInTheDocument();
  expect(screen.getByText('Por comenzar')).toBeInTheDocument();
  expect(screen.getByRole('link',{name:/elegir una rutina/i})).toHaveAttribute('href','/entrenamientos');
});
test('pagina el registro y permite navegar por flechas e indicadores', async () => {
  mostrar(Array.from({length:12}, (_, i) => String(i+1)));
  expect(screen.getByText('Meta alcanzada')).toBeInTheDocument();
  const registro = screen.getByRole('region',{name:'Rutinas registradas'});
  expect(within(registro).getAllByRole('listitem')).toHaveLength(4);
  await userEvent.click(within(registro).getByRole('button',{name:'Siguiente'}));
  expect(within(registro).getByText('Cardio bajo impacto')).toBeInTheDocument();
  await userEvent.click(within(registro).getByRole('button',{name:'Anterior'}));
  expect(within(registro).getByText('Cardio de alta energía')).toBeInTheDocument();
  await userEvent.click(within(registro).getByRole('button',{name:'Ir a página 3'}));
  expect(within(registro).getByText('Movilidad de columna')).toBeInTheDocument();
});
