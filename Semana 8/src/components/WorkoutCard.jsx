import { Link } from 'react-router-dom';
export default function WorkoutCard({ entrenamiento, completado }) {
  return <article className="workout-card" data-testid="workout-card">
    <div className={`catalog-art art-${entrenamiento.categoria.toLowerCase()}`} aria-hidden="true"><span className="art-label">FITTRACK / {entrenamiento.categoria.toUpperCase()}</span><span className="catalog-number">{entrenamiento.id.padStart(2, '0')}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{entrenamiento.categoria === 'Fuerza' ? <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/> : entrenamiento.categoria === 'Cardio' ? <path d="m13 2-9 12h7l-1 8 10-12h-7z"/> : <path d="M12 20C4 20 2 12 3 8c4 0 7 3 9 8 2-5 5-8 9-8 1 4-1 12-9 12Z M8 12c0-4 2-7 4-9 2 2 4 5 4 9"/>}</svg></div>
    <div className="card-top"><span className="chip">{entrenamiento.categoria}</span>{completado && <span className="complete-chip">✓ Completado</span>}</div>
    <h3>{entrenamiento.titulo}</h3>
    <div className="workout-meta"><span className="difficulty-meter" aria-hidden="true"><i/><i className={entrenamiento.nivel !== 'Principiante' ? 'filled' : ''}/><i className={entrenamiento.nivel === 'Avanzado' ? 'filled' : ''}/></span><p className="muted">{entrenamiento.nivel} · {entrenamiento.duracion} minutos</p></div>
    <Link className="card-link" to={`/entrenamientos/${entrenamiento.id}`}>Ver detalles <span aria-hidden="true">→</span></Link>
  </article>;
}
