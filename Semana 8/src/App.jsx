import './styles.css';
import { useState } from 'react';
import { BrowserRouter, HashRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import Inicio from './components/Inicio';
import Catalogo from './components/Catalogo';
import Progreso from './components/Progreso';
import Detalle from './components/Detalle';
import { STORAGE_KEY, leerCompletados } from './services/progresoStorage';
export default function App() {
  const [completados, setCompletados] = useState(leerCompletados);
  const alternarCompletado = (id) => setCompletados((actuales) => {
    const siguientes = actuales.includes(id) ? actuales.filter((item) => item !== id) : [...actuales, id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(siguientes));
    return siguientes;
  });
  const Router = window.location.pathname.startsWith("/DUOC-DFII003/semana-08/") ? HashRouter : BrowserRouter;
  return <Router>
    <header className="site-header performance-header">
      <nav className="container nav" aria-label="Principal">
        <Link to="/" className="brand"><span className="brand-symbol" aria-hidden="true">//</span>Fit<span>Track</span></Link>
        <NavLink className="nav-link" end to="/">Inicio</NavLink>
        <NavLink className="nav-link" to="/entrenamientos">Entrenamientos</NavLink>
        <NavLink className="nav-link" to="/progreso">Progreso</NavLink>
        <span className="progress-tag" data-testid="progress">{completados.length} completados</span>
      </nav>
    </header>
    <Routes>
      <Route path="/" element={<Inicio completados={completados}/>}/>
      <Route path="/entrenamientos" element={<Catalogo completados={completados}/>}/>
      <Route path="/progreso" element={<Progreso completados={completados}/>}/>
      <Route path="/entrenamientos/:id" element={<Detalle completados={completados} alternarCompletado={alternarCompletado}/>}/>
      <Route path="*" element={<section className="container content-section"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></section>}/>
    </Routes>
    <footer className="footer">FitTrack · Desarrollo Frontend II · Semana 8 · Duoc UC</footer>
  </Router>;
}

