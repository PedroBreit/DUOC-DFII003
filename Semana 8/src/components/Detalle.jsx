import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { obtenerDetalle } from '../services/entrenamientos';
import { workouts } from '../mocks/data';
import './Detalle.css';

export default function Detalle({ completados, alternarCompletado }) {
  const { id } = useParams();
  const entrenamiento = workouts.find((item) => item.id === id);
  const [resultado, setResultado] = useState(null);
  useEffect(() => {
    if (!entrenamiento) return;
    let activo = true;
    obtenerDetalle(id).then((datos) => {
      if (activo) setResultado({ id, detalle: datos, estado: 'listo' });
    }).catch(() => {
      if (activo) setResultado({ id, estado: 'error' });
    });
    return () => { activo = false; };
  }, [id, entrenamiento]);
  const estado = resultado?.id === id ? resultado.estado : 'cargando';
  const detalle = resultado?.detalle;
  const completado = completados.includes(id);
  if (!entrenamiento) return <main className="performance-detail detail-missing"><h2>Entrenamiento no encontrado</h2><Link className="back-link" to="/entrenamientos">Volver al catálogo</Link></main>;
  return <main className="performance-detail">
    <Link className="detail-back" to="/entrenamientos"><span aria-hidden="true">←</span> Volver a entrenamientos</Link>
    <div className="detail-layout">
      <section className={`routine-overview routine-${entrenamiento.categoria.toLowerCase()}`} aria-label="Resumen de la rutina">
        <div className="routine-art" aria-hidden="true">
          <span className="routine-art-label">FITTRACK / {entrenamiento.categoria.toUpperCase()}</span>
          <span className="routine-number">{id.padStart(2, '0')}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{entrenamiento.categoria === 'Fuerza' ? <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/> : entrenamiento.categoria === 'Cardio' ? <path d="m13 2-9 12h7l-1 8 10-12h-7z"/> : <path d="M12 20C4 20 2 12 3 8c4 0 7 3 9 8 2-5 5-8 9-8 1 4-1 12-9 12Z M8 12c0-4 2-7 4-9 2 2 4 5 4 9"/>}</svg>
        </div>
        <div className="routine-summary">
          <p className="routine-kicker">TU RUTINA</p>
          <h1>{entrenamiento.titulo}</h1>
          <div className="routine-tags"><span>{entrenamiento.categoria}</span><span className="routine-level"><i aria-hidden="true"/>{entrenamiento.nivel}</span></div>
          {estado === 'listo' && <div className="routine-metrics">
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 22c-5 0-8-3-8-7 0-4 3-6 5-9 0 3 2 4 2 4 2-2 3-5 3-8 4 4 6 8 6 13 0 4-3 7-8 7Z"/></svg><strong>{detalle.calorias}</strong><span>Calorías estimadas</span></div>
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg><strong>{entrenamiento.duracion} min</strong><span>Duración total</span></div>
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 6h16M4 12h16M4 18h16"/></svg><strong>{detalle.ejercicios.length}</strong><span>Ejercicios</span></div>
          </div>}
        </div>
      </section>
      <section className="routine-plan" aria-label="Plan de entrenamiento">
        <div className="routine-plan-head"><div><p className="routine-kicker">PLAN DE ENTRENAMIENTO</p><h2>Ejercicios de la rutina</h2></div><span className={`routine-state ${completado ? 'is-complete' : ''}`}><i aria-hidden="true"/>{completado ? 'Completado' : 'Pendiente'}</span></div>
        {estado === 'cargando' && <p className="routine-message" role="status">Cargando detalles...</p>}
        {estado === 'error' && <p className="routine-message" role="alert">No fue posible cargar el detalle del entrenamiento.</p>}
        {estado === 'listo' && <><ol className="routine-exercises">{detalle.ejercicios.map((ejercicio, index) => <li key={ejercicio.nombre}><span className="exercise-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="exercise-name">{ejercicio.nombre}</span><strong>{ejercicio.repeticiones}</strong></li>)}</ol>
          <div className="routine-finish"><button className={`routine-complete-button ${completado ? 'is-complete' : ''}`} onClick={() => alternarCompletado(id)}><span aria-hidden="true">{completado ? '↶' : '✓'}</span>{completado ? 'Marcar como pendiente' : 'Marcar como completado'}</button>{completado && <p role="status" className="routine-success">Rutina completada.</p>}</div>
        </>}
      </section>
    </div>
  </main>;
}
