import { useState } from 'react';
import { Link } from 'react-router-dom';
import { workouts, workoutDetails } from '../mocks/data';
import './Progreso.css';

const categorias = ['Cardio', 'Fuerza', 'Movilidad'];
const PAGE_SIZE = 4;

export default function Progreso({ completados }) {
  const [pagina, setPagina] = useState(0);
  const registrados = workouts.filter((rutina) => completados.includes(rutina.id));
  const total = registrados.length;
  const porcentaje = Math.round(total / workouts.length * 100);
  const minutos = registrados.reduce((suma, rutina) => suma + rutina.duracion, 0);
  const calorias = registrados.reduce((suma, rutina) => suma + workoutDetails[rutina.id].calorias, 0);
  const paginas = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const actual = Math.min(pagina, paginas - 1);
  const visibles = registrados.slice(actual * PAGE_SIZE, (actual + 1) * PAGE_SIZE);
  return <main className="performance-progress">
    <header className="progress-heading"><div><h1>Mi progreso</h1></div><Link className="progress-action" to="/entrenamientos">Explorar entrenamientos <span aria-hidden="true">→</span></Link></header>
    <div className="progress-dashboard">
      <section className="progress-panel progress-overview" aria-label="Progreso general">
        <div className="progress-panel-head"><div><h2>Tu rendimiento</h2></div><span className="progress-state">{total === 0 ? 'Por comenzar' : total === workouts.length ? 'Meta alcanzada' : 'En marcha'}</span></div>
        <div className="progress-ring-area"><div className="progress-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle className="ring-track" cx="60" cy="60" r="51"/><circle className="ring-value" cx="60" cy="60" r="51" pathLength="100" strokeDasharray={`${porcentaje} 100`}/></svg><div><strong>{porcentaje}%</strong><span>del catálogo</span></div></div><div className="progress-ring-copy"><strong>{total} de {workouts.length}</strong><p>Rutinas completadas</p><small>{workouts.length - total} pendientes</small></div></div>
        <div className="progress-metrics"><div><span aria-hidden="true">◷</span><strong>{minutos} <small>min</small></strong><p>Tiempo estimado</p></div><div><span aria-hidden="true">♨</span><strong>{calorias} <small>kcal</small></strong><p>Calorías estimadas</p></div></div>
      </section>
      <section className="progress-panel progress-categories" aria-label="Progreso por categoría"><div className="progress-panel-head"><div><h2>Por categoría</h2></div></div><div className="progress-category-list">{categorias.map((categoria) => { const disponibles = workouts.filter((rutina) => rutina.categoria === categoria).length; const hechos = registrados.filter((rutina) => rutina.categoria === categoria).length; return <div className={`progress-category category-${categoria.toLowerCase()}`} key={categoria}><div><strong>{categoria}</strong><span>{hechos} / {disponibles}</span></div><div className="progress-bar" role="progressbar" aria-label={categoria} aria-valuemin={0} aria-valuemax={disponibles} aria-valuenow={hechos}><i style={{width: `${hechos / disponibles * 100}%`}}/></div></div>; })}</div></section>
      <section className="progress-panel progress-history" aria-label="Rutinas registradas"><div className="progress-panel-head"><div><h2>Rutinas completadas</h2></div><span className="progress-state">{total} registradas</span></div>
        {total === 0 ? <div className="progress-empty"><strong>Sin rutinas completadas.</strong><p>Completa una rutina para verla en tu registro.</p><Link to="/entrenamientos">Elegir una rutina →</Link></div> : <ul className="progress-history-list">{visibles.map((rutina) => <li key={rutina.id}><Link to={`/entrenamientos/${rutina.id}`}><span className="progress-check" aria-hidden="true">✓</span><span className="progress-history-name"><strong>{rutina.titulo}</strong><small>{rutina.categoria} · {rutina.nivel}</small></span><span className="progress-history-time">{rutina.duracion} min</span><span className="progress-history-arrow" aria-hidden="true">→</span></Link></li>)}</ul>}
        {paginas > 1 && <nav className="progress-pagination" aria-label="Páginas de rutinas completadas"><button aria-label="Anterior" disabled={actual === 0} onClick={() => setPagina(actual - 1)}>‹</button>{Array.from({length: paginas}, (_, indice) => <button key={indice} className="progress-dot" aria-label={`Ir a página ${indice + 1}`} aria-current={actual === indice ? 'page' : undefined} onClick={() => setPagina(indice)}/>)}<button aria-label="Siguiente" disabled={actual === paginas - 1} onClick={() => setPagina(actual + 1)}>›</button></nav>}
        
      </section>
    </div>
  </main>;
}
