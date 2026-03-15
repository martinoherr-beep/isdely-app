import { useState } from 'react';
import MenuModal from './MenuModal';
import './TarjetaNegocio.css';

const TarjetaNegocio = (props) => {
  const [mostrarMenu, setMostrarMenu] = useState(false);

  const manejarClick = () => {
    console.log("Botón presionado para:", props.nombre);
    setMostrarMenu(true);
  };

  return (
    <>
      <div className="tarjeta-container">
        <div className="tarjeta-imagen">
          <img src={props.imagen} alt={props.nombre} />
          <span className="badge-categoria">{props.categoria}</span>
        </div>
        
        <div className="tarjeta-info">
          <h3>{props.nombre}</h3>
          <p className="descripcion">{props.descripcion}</p>
          
          <div className="acciones-botones">
            <button 
              type="button" 
              onClick={manejarClick} 
              className="btn-menu"
              style={{ cursor: 'pointer', zIndex: 10 }}
            >
              📖 Ver Menú Interactivo
            </button>
            
            <button 
              type="button" 
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.nombre + " " + props.ubicacion)}`)} 
              className="btn-secundario"
            >
              📍 Ubicación
            </button>
          </div>
        </div>
      </div>

      {/* Forzamos que el modal esté fuera de cualquier contenedor relativo */}
      {mostrarMenu && (
        <MenuModal 
          abierto={mostrarMenu} 
          cerrar={() => setMostrarMenu(false)} 
          negocio={props} 
        />
      )}
    </>
  );
};

export default TarjetaNegocio;