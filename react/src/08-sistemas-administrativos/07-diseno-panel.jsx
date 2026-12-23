// Diseño de un panel administrativo
// ---------------------------------
// Una pantalla administrativa junta muchas piezas: menú, encabezado, tarjetas con
// totales, filtros, una tabla y formularios. Para no perderse:
//
// 1. Divide la pantalla en componentes, uno por pieza.
// 2. Pon los datos en el componente que contiene a todas (aquí, DisenoPanel) y baja
//    a cada pieza solo lo que necesita. Al registrar una venta, la tabla y los
//    totales se actualizan solos porque salen del mismo estado. Y como DisenoPanel
//    nunca desaparece, las ventas no se pierden al cambiar de pantalla.
// 3. Coloca las piezas con CSS Grid (mira 07-diseno-panel.module.css).
//
//     DisenoPanel
//     ├── menú y encabezado
//     ├── Ventas
//     │   ├── Resumen          (tarjetas)
//     │   ├── FormularioVenta
//     │   ├── Filtros
//     │   └── TablaVentas
//     └── Ajustes              (otro formulario)
//
// Aquí el menú cambia de pantalla con un estado para tener todo en un archivo. En
// una aplicación real cada opción sería una ruta (sección 07), con su propia URL.
//
// Reto: agrega una tarjeta con la venta más alta y una opción nueva en el menú.

import { useState } from 'react';
import estilos from './07-diseno-panel.module.css';

const VENDEDORES = ['Ana', 'Luis', 'Marta'];

const INICIALES = [
  { id: 1, vendedor: 'Ana', concepto: 'Sillas de oficina', total: 7200 },
  { id: 2, vendedor: 'Luis', concepto: 'Escritorio', total: 5400 },
  { id: 3, vendedor: 'Ana', concepto: 'Lámparas', total: 1250 },
  { id: 4, vendedor: 'Marta', concepto: 'Archivero', total: 3100 },
];

const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

function Resumen({ ventas }) {
  const total = ventas.reduce((suma, venta) => suma + venta.total, 0);
  // Sin ventas, 0 / 0 daría NaN ("no es un número"): lo evitamos.
  const promedio = ventas.length > 0 ? total / ventas.length : 0;

  return (
    <div className="resumen">
      <div className="tarjeta">
        Vendido <strong>{moneda.format(total)}</strong>
      </div>
      <div className="tarjeta">
        Ventas <strong>{ventas.length}</strong>
      </div>
      <div className="tarjeta">
        Promedio <strong>{moneda.format(promedio)}</strong>
      </div>
    </div>
  );
}

function FormularioVenta({ alRegistrar }) {
  function enviar(e) {
    e.preventDefault();
    const formulario = new FormData(e.target);
    alRegistrar({
      vendedor: formulario.get('vendedor'),
      concepto: formulario.get('concepto'),
      total: Number(formulario.get('total')),
    });
    e.target.reset();
  }

  return (
    <form onSubmit={enviar} className="tarjeta" style={{ marginTop: '1rem' }}>
      <div className="campos">
        <label>
          Concepto <input name="concepto" required />
        </label>
        <label>
          Total <input type="number" name="total" min="1" step="0.01" required />
        </label>
        <label>
          Vendedor
          <select name="vendedor">
            {VENDEDORES.map((nombre) => (
              <option key={nombre}>{nombre}</option>
            ))}
          </select>
        </label>
      </div>
      <button type="submit">Registrar venta</button>
    </form>
  );
}

function Filtros({ vendedor, alCambiar }) {
  return (
    <label>
      Mostrar ventas de{' '}
      <select value={vendedor} onChange={(e) => alCambiar(e.target.value)}>
        <option value="">todos</option>
        {VENDEDORES.map((nombre) => (
          <option key={nombre}>{nombre}</option>
        ))}
      </select>
    </label>
  );
}

function TablaVentas({ ventas }) {
  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <caption>Ventas</caption>
        <thead>
          <tr>
            <th scope="col">Concepto</th>
            <th scope="col">Vendedor</th>
            <th scope="col" className="numero">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {ventas.map((venta) => (
            <tr key={venta.id}>
              <td>{venta.concepto}</td>
              <td>{venta.vendedor}</td>
              <td className="numero">{moneda.format(venta.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Ventas({ ventas, alRegistrar }) {
  const [vendedor, setVendedor] = useState('');

  // El resumen y la tabla reciben la MISMA lista filtrada: siempre coinciden.
  const visibles = ventas.filter((venta) => vendedor === '' || venta.vendedor === vendedor);

  return (
    <>
      <Resumen ventas={visibles} />
      <FormularioVenta alRegistrar={alRegistrar} />
      <Filtros vendedor={vendedor} alCambiar={setVendedor} />
      <TablaVentas ventas={visibles} />
    </>
  );
}

function Ajustes({ empresa, alGuardar }) {
  function enviar(e) {
    e.preventDefault();
    alGuardar(new FormData(e.target).get('empresa'));
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Nombre de la empresa <input name="empresa" required defaultValue={empresa} />
      </label>
      <button type="submit">Guardar ajustes</button>
    </form>
  );
}

export default function DisenoPanel() {
  const [pantalla, setPantalla] = useState('Ventas');
  const [empresa, setEmpresa] = useState('Muebles MX');
  const [ventas, setVentas] = useState(INICIALES);

  const registrar = (venta) => setVentas([{ ...venta, id: Date.now() }, ...ventas]);

  return (
    <div className={estilos.panel}>
      <nav className={estilos.menu} aria-label="Menú del panel">
        {['Ventas', 'Ajustes'].map((opcion) => (
          <button
            key={opcion}
            type="button"
            aria-current={opcion === pantalla ? 'page' : undefined}
            onClick={() => setPantalla(opcion)}
          >
            {opcion}
          </button>
        ))}
      </nav>

      <div className={estilos.encabezado}>
        <h3>{pantalla}</h3>
        <span className="concepto">{empresa}</span>
      </div>

      <div className={estilos.contenido}>
        {pantalla === 'Ventas' ? (
          <Ventas ventas={ventas} alRegistrar={registrar} />
        ) : (
          <Ajustes empresa={empresa} alGuardar={setEmpresa} />
        )}
      </div>
    </div>
  );
}
