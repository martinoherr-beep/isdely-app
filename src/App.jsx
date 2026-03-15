import { useState, useEffect } from 'react';
import { locales } from './data/negocios';
import TarjetaNegocio from './components/TarjetaNegocio';
import './App.css';

function App() {
  const [categoriaActual, setCategoriaActual] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [soloFavoritos, setSoloFavoritos] = useState(false); // NUEVO ESTADO
  
  const [favoritos, setFavoritos] = useState(() => {
    const guardados = localStorage.getItem('favoritos-directorio');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem('favoritos-directorio', JSON.stringify(favoritos));
  }, [favoritos]);

  const toggleFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter(favId => favId !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const categorias = ['Todos', ...new Set(locales.map(l => l.categoria))];

  // FILTRO MAESTRO: Categoría + Búsqueda + Favoritos
  const localesFiltrados = locales.filter(local => {
    const coincideCategoria = categoriaActual === 'Todos' || local.categoria === categoriaActual;
    const coincideBusqueda = local.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideFavorito = !soloFavoritos || favoritos.includes(local.id); // Si soloFavoritos es true, debe estar en el array de favs
    
    return coincideCategoria && coincideBusqueda && coincideFavorito;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>📍 ISdely</h1>
        <p>Tus lugares favoritos en un solo lugar</p>
      </header>

      <section className="filtros-section">
        <input 
          type="text" 
          placeholder="Buscar negocio..." 
          className="search-input"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <div className="controles-filtro">
          <div className="categorias-container">
            {categorias.map(cat => (
              <button 
                key={cat}
                className={`btn-filtro ${categoriaActual === cat && !soloFavoritos ? 'active' : ''}`}
                onClick={() => {
                  setCategoriaActual(cat);
                  setSoloFavoritos(false); // Al cambiar categoría, quitamos el filtro de favoritos
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* BOTÓN ESPECIAL DE FAVORITOS */}
          <button 
            className={`btn-ver-favoritos ${soloFavoritos ? 'active' : ''}`}
            onClick={() => setSoloFavoritos(!soloFavoritos)}
          >
            {soloFavoritos ? '❤️ Viendo Favoritos' : '🤍 Ver Favoritos'}
          </button>
        </div>
      </section>

      <main className="grid-negocios">
        {localesFiltrados.length > 0 ? (
          localesFiltrados.map(local => (
            <TarjetaNegocio 
              key={local.id} 
              {...local} 
              esFavorito={favoritos.includes(local.id)}
              onToggleFavorito={() => toggleFavorito(local.id)}
            />
          ))
        ) : (
          <div className="no-results">
            <p>{soloFavoritos ? "Aún no tienes favoritos guardados." : "No se encontraron resultados."}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;