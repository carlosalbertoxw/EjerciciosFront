// Componente que se carga de forma diferida (ver 03-rutas-protegidas.jsx).
// Este archivo no se descarga hasta que alguien entra al panel. lazy() necesita
// que el componente sea el "export default" del archivo.
export default function PanelPrivado({ usuario }) {
  return (
    <div className="tarjeta" style={{ background: '#f0fdf4' }}>
      <h3>🔓 Panel privado</h3>
      <p>Hola, {usuario}. Solo ves esto porque iniciaste sesión.</p>
    </div>
  );
}
