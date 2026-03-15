import { useState } from 'react';
import './MenuModal.css';

const MenuModal = ({ abierto, cerrar, negocio }) => {
  if (!abierto) return null;

  const [cantidades, setCantidades] = useState({});
  const [cliente, setCliente] = useState('');
  const [entrega, setEntrega] = useState('Recoger');

  const menuValido = negocio?.menu || [];

  const modificarCantidad = (nombre, cambio) => {
    setCantidades(prev => ({
      ...prev,
      [nombre]: Math.max(0, (prev[nombre] || 0) + cambio)
    }));
  };

  // --- LÓGICA DEL TOTAL ---
  const seleccionados = menuValido.filter(p => (cantidades[p.nombre] || 0) > 0);
  
  const total = seleccionados.reduce((suma, producto) => {
    // Quitamos el "$" y convertimos a número
    const precioNumerico = parseInt(producto.precio.replace('$', '')) || 0;
    return suma + (precioNumerico * cantidades[producto.nombre]);
  }, 0);

  const enviarPedido = () => {
    if (seleccionados.length === 0) return alert("Selecciona al menos un producto");
    if (!cliente.trim()) return alert("Escribe tu nombre para el pedido");
    
    let texto = `*NUEVO PEDIDO - ${negocio.nombre.toUpperCase()}*\n`;
    texto += `👤 Cliente: ${cliente}\n`;
    texto += `🛵 Entrega: ${entrega}\n`;
    texto += `--------------------------\n`;
    
    seleccionados.forEach(p => {
      const subtotal = (parseInt(p.precio.replace('$', '')) || 0) * cantidades[p.nombre];
      texto += `- ${cantidades[p.nombre]}x ${p.nombre} ($${subtotal})\n`;
    });
    
    texto += `--------------------------\n`;
    texto += `*💰 TOTAL: $${total}*`; // Se añade el total al WhatsApp
    
    window.open(`https://wa.me/${negocio.telefono}?text=${encodeURIComponent(texto)}`, '_blank');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="btn-cerrar" onClick={cerrar}>×</button>
        <h2 style={{color: '#333'}}>{negocio.nombre}</h2>
        
        {/* FORMULARIO */}
        <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '10px', marginBottom: '15px' }}>
          <input 
            type="text" 
            placeholder="Tu Nombre..." 
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
          />
          <select 
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            value={entrega} 
            onChange={(e) => setEntrega(e.target.value)}
          >
            <option value="Recoger">Pasaré a recoger</option>
            <option value="Domicilio">Envío a domicilio</option>
          </select>
        </div>

        {/* LISTA DE PRODUCTOS */}
        <div className="lista-productos" style={{maxHeight: '250px', overflowY: 'auto'}}>
          {menuValido.map((item, index) => (
            <div key={index} style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee'}}>
              <div>
                <div style={{fontWeight: 'bold', color: '#333'}}>{item.nombre}</div>
                <div style={{color: '#666'}}>{item.precio}</div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <button onClick={() => modificarCantidad(item.nombre, -1)} style={{width: '30px', cursor: 'pointer'}}>-</button>
                <span style={{color: '#333'}}>{cantidades[item.nombre] || 0}</span>
                <button onClick={() => modificarCantidad(item.nombre, 1)} style={{width: '30px', cursor: 'pointer'}}>+</button>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER CON TOTAL VISUAL */}
        <div style={{ marginTop: '20px', borderTop: '2px solid #eee', paddingTop: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', marginBottom: '15px', color: '#333' }}>
            <span>Total:</span>
            <strong>${total}</strong>
          </div>
          <button className="btn-enviar-pedido" onClick={enviarPedido}>
            🚀 Enviar pedido por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;