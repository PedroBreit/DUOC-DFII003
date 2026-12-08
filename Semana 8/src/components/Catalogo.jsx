import { useEffect, useState } from 'react';
import { listarEntrenamientos } from '../services/entrenamientos';
import { useSearchParams } from 'react-router-dom';
import WorkoutCard from './WorkoutCard';
import './Catalogo.css';
export default function Catalogo({ completados }) {
  const [params, setParams] = useSearchParams();
  const categoria = params.get('categoria') || 'Todas';
  const [pagina, setPagina] = useState(1);
  const setCategoria = (valor) => { setPagina(1); setParams(valor === 'Todas' ? {} : { categoria: valor }); };
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [estado, setEstado] = useState('cargando');
  useEffect(() => {
    let activo = true;
    listarEntrenamientos().then((datos) => { if (activo) { setEntrenamientos(datos); setEstado('listo'); } }).catch(() => { if (activo) setEstado('error'); });
    return () => { activo = false; };
  }, []);
  const visibles = entrenamientos.filter((item) => (categoria === 'Todas' || item.categoria === categoria) && item.titulo.toLowerCase().includes(busqueda.trim().toLowerCase()));
  const paginas = Math.max(1, Math.ceil(visibles.length / 6));
  const actual = Math.min(pagina, paginas);
  return <section id="catalogo" className="container content-section performance-catalog" aria-label="Catálogo de entrenamientos">
    <div className="section-head"><div><p className="eyebrow">TU PRÓXIMO DESAFÍO</p><h2>Explora entrenamientos</h2><p className="muted">Encuentra una rutina para tu ritmo y objetivos.</p></div><span className="count">{visibles.length} rutinas</span></div>
    <div className="catalog-toolbar"><div className="category-tabs" role="group" aria-label="Filtrar por categoría">{['Todas', 'Cardio', 'Fuerza', 'Movilidad'].map((tipo) => <button key={tipo} type="button" aria-pressed={categoria === tipo} onClick={() => setCategoria(tipo)}>{tipo}</button>)}</div><div className="filters"><label htmlFor="buscar">Buscar rutina<input id="buscar" placeholder="Ej. fuerza, yoga..." value={busqueda} onChange={(e) => { setBusqueda(e.target.value); setPagina(1); }}/></label><label htmlFor="categoria">Categoría<select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}><option>Todas</option><option>Cardio</option><option>Fuerza</option><option>Movilidad</option></select></label></div></div>
    {estado === 'cargando' && <p role="status">Cargando entrenamientos...</p>}
    {estado === 'error' && <div role="alert">No se pudieron cargar los entrenamientos. Recarga la página.</div>}
    {estado === 'listo' && (visibles.length ? <div className="workout-grid">{visibles.slice((actual - 1) * 6, actual * 6).map((item) => <WorkoutCard key={item.id} entrenamiento={item} completado={completados.includes(item.id)}/>)}</div> : <p role="status" className="empty">No hay entrenamientos para esta búsqueda.</p>)}
    {estado === 'listo' && paginas > 1 && <nav className="catalog-pages" aria-label="Páginas de entrenamientos">
      <button type="button" className="page-arrow" aria-label="Anterior" disabled={actual === 1} onClick={() => setPagina(actual - 1)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
      <div className="page-dots">{Array.from({ length: paginas }, (_, indice) => <button key={indice} type="button" className="page-dot" aria-label={`Ir a la página ${indice + 1}`} aria-current={actual === indice + 1 ? 'page' : undefined} onClick={() => setPagina(indice + 1)}/>)}</div>
      <button type="button" className="page-arrow" aria-label="Siguiente" disabled={actual === paginas} onClick={() => setPagina(actual + 1)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    </nav>}
  </section>;
}
