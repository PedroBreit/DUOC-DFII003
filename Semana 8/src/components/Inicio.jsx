import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarEntrenamientos } from '../services/entrenamientos';
import './Inicio.css';

function Icono({ tipo }) {
  const trazos = {
    Fuerza: <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>,
    Cardio: <path d="m13 2-9 12h7l-1 8 10-12h-7z"/>,
    Movilidad: <><path d="M12 20C4 20 2 12 3 8c4 0 7 3 9 8 2-5 5-8 9-8 1 4-1 12-9 12Z"/><path d="M8 12c0-4 2-7 4-9 2 2 4 5 4 9"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{trazos[tipo]}</svg>;
}

export default function Inicio({ completados }) {
  const [rutinas, setRutinas] = useState([]);
  const [estado, setEstado] = useState('cargando');
  const [indice, setIndice] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [interaccion, setInteraccion] = useState(false);
  useEffect(() => {
    let activo = true;
    listarEntrenamientos().then((datos) => { if (activo) { setRutinas(datos); setEstado('listo'); } }).catch(() => { if (activo) setEstado('error'); });
    return () => { activo = false; };
  }, []);
  const destacadas = rutinas.slice(0, 6);
  const paginas = Math.ceil(destacadas.length / 3);
  useEffect(() => {
    if (pausa || interaccion || paginas < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndice((actual) => (actual + 1) % paginas), 6500);
    return () => clearInterval(timer);
  }, [pausa, interaccion, paginas]);
  const terminadas = rutinas.filter((r) => completados.includes(r.id));
  const porcentaje = rutinas.length ? Math.round(terminadas.length / rutinas.length * 100) : 0;
  return <main className="performance-home performance-v4">
    <div className="performance-top">
      <section className="performance-hero" aria-labelledby="hero-title">
        <div className="performance-hero-inner">
          <p className="performance-kicker">FITNESS <span>×</span> PROGRESO <span>×</span> RENDIMIENTO</p>
          <h1 id="hero-title">Supera tus<br/><em>límites<span aria-hidden="true"> //</span></em></h1>
          <p className="performance-intro">Entrena con foco, mide tu progreso y transforma tu rendimiento con FitTrack.</p>
          <div className="performance-actions"><Link className="performance-primary" to="/entrenamientos">Explorar entrenamientos <span aria-hidden="true">→</span></Link><Link className="performance-secondary" to="/progreso">Ver progreso</Link></div>
        </div>
        <span className="hero-edition" aria-hidden="true">FITTRACK / PERFORMANCE</span>
      </section>
      <section id="progreso" className="performance-progress" aria-label="Tu progreso">
        <div className="performance-panel-heading"><span>MI ACTIVIDAD</span><Link to="/progreso" aria-label="Abrir actividad">↗</Link></div>
        <div className="activity-ring" style={{ '--avance': `${porcentaje}%` }}><div><strong>{porcentaje}%</strong><small>del catálogo</small></div></div>
        <div className="activity-stat"><div><strong>{completados.length}<small> / {rutinas.length || '—'}</small></strong><span>Rutinas completadas</span></div><div><strong>{terminadas.reduce((total,r) => total + r.duracion,0)}</strong><span>Minutos estimados</span></div></div>
        <div className="activity-status"><span aria-hidden="true"/> {completados.length ? 'En marcha' : 'Por comenzar'}</div>
        <Link className="activity-link" to="/progreso">Mi progreso <span aria-hidden="true">→</span></Link>
      </section>
    </div>
    <section className="performance-programs" aria-labelledby="programas-title" onMouseEnter={() => setInteraccion(true)} onMouseLeave={() => setInteraccion(false)} onFocus={() => setInteraccion(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setInteraccion(false); }}>
      <div className="performance-section-head"><div><p className="carousel-kicker">ELIGE TU DESAFÍO</p><h2 id="programas-title"><span aria-hidden="true">//</span> Programas destacados</h2></div><div className="carousel-controls"><Link to="/entrenamientos">Ver todos los programas →</Link><button type="button" aria-label="Anterior" disabled={paginas < 2} onClick={() => setIndice((n) => (n + paginas - 1) % paginas)}>‹</button><button type="button" aria-label="Siguiente" disabled={paginas < 2} onClick={() => setIndice((n) => (n + 1) % paginas)}>›</button><button type="button" aria-label={pausa ? 'Reanudar carrusel' : 'Pausar carrusel'} onClick={() => setPausa((v) => !v)}>{pausa ? '▶' : 'Ⅱ'}</button></div></div>
      {estado === 'cargando' && <p role="status">Cargando programas...</p>}
      {estado === 'error' && <p role="alert">No se pudieron cargar los programas.</p>}
      {estado === 'listo' && <><div className="performance-program-grid" key={indice}>{destacadas.slice(indice * 3, indice * 3 + 3).map((rutina) => <Link key={rutina.id} className={`performance-program program-${rutina.categoria.toLowerCase()}`} to={`/entrenamientos/${rutina.id}`}><span className="performance-program-index" aria-hidden="true">0{rutina.id}</span><span className="performance-program-icon"><Icono tipo={rutina.categoria}/></span><div><span className="program-category">{rutina.categoria} · {rutina.duracion} MIN</span><h3>{rutina.titulo}</h3><p>{rutina.nivel}{completados.includes(rutina.id) ? ' · Completado' : ''}</p></div><span className="performance-arrow" aria-hidden="true">›</span></Link>)}</div><div className="carousel-dots">{Array.from({length: paginas}, (_, n) => <button key={n} type="button" aria-label={`Ver grupo ${n + 1}`} aria-current={n === indice ? 'true' : undefined} onClick={() => setIndice(n)}/>)}</div></>}
    </section>
  </main>;
}
