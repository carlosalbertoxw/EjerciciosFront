// Un formulario para crear y editar
// ---------------------------------
// Crear y editar piden los mismos campos, así que se usa UN solo formulario:
//   - crear:  empieza vacío
//   - editar: empieza con los datos del registro elegido
//
// El formulario recibe el registro en la prop "cliente" (null si es nuevo) y lo
// usa como valor inicial de su estado:
//
//     const [datos, setDatos] = useState(cliente ?? VACIO);
//
// El detalle importante: useState solo mira ese valor la PRIMERA vez. Si el
// formulario ya está en pantalla y eliges otro cliente, los campos no cambian.
// La solución es darle una key distinta por cliente: al cambiar la key, React
// descarta el formulario anterior y crea uno nuevo con los datos correctos.
//
//     <FormularioCliente key={editando?.id ?? 'nuevo'} cliente={editando} />
//
// Reto: agrega un campo "teléfono" al formulario, a los datos y a la tabla.

import { useState } from 'react';

const VACIO = { nombre: '', correo: '', tipo: 'persona', alta: '', credito: 0, activo: true };

const INICIALES = [
  {
    id: 1,
    nombre: 'Ana Torres',
    correo: 'ana@ejemplo.com',
    tipo: 'persona',
    alta: '2026-01-15',
    credito: 5000,
    activo: true,
  },
  {
    id: 2,
    nombre: 'Papelería Sol',
    correo: 'ventas@sol.example',
    tipo: 'empresa',
    alta: '2025-11-03',
    credito: 40000,
    activo: false,
  },
];

function FormularioCliente({ cliente, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(cliente ?? VACIO);

  function cambiar(e) {
    const { name, type, value, checked } = e.target;
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value });
  }

  function enviar(e) {
    e.preventDefault();
    // El valor de un <input type="number"> también llega como texto.
    alGuardar({ ...datos, credito: Number(datos.credito) });
    setDatos(VACIO);
  }

  return (
    <form onSubmit={enviar} className="tarjeta">
      <h3>{cliente ? `Editar a ${cliente.nombre}` : 'Nuevo cliente'}</h3>

      <div className="campos">
        <label>
          Nombre
          <input name="nombre" required value={datos.nombre} onChange={cambiar} />
        </label>
        <label>
          Correo
          <input type="email" name="correo" required value={datos.correo} onChange={cambiar} />
        </label>
        <label>
          Tipo
          <select name="tipo" value={datos.tipo} onChange={cambiar}>
            <option value="persona">Persona</option>
            <option value="empresa">Empresa</option>
          </select>
        </label>
        {/* type="date" trabaja con texto en formato año-mes-día: '2026-01-15'. */}
        <label>
          Fecha de alta
          <input type="date" name="alta" required value={datos.alta} onChange={cambiar} />
        </label>
        <label>
          Límite de crédito
          <input type="number" name="credito" min="0" value={datos.credito} onChange={cambiar} />
        </label>
      </div>
      <label>
        <input type="checkbox" name="activo" checked={datos.activo} onChange={cambiar} /> Activo
      </label>

      <div className="fila">
        <button type="submit">{cliente ? 'Guardar cambios' : 'Crear cliente'}</button>
        {cliente && (
          <button type="button" className="secundario" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default function FormularioCrearEditar() {
  const [clientes, setClientes] = useState(INICIALES);
  const [editando, setEditando] = useState(null);

  function guardar(datos) {
    if (editando) {
      setClientes(clientes.map((c) => (c.id === editando.id ? datos : c)));
    } else {
      // En un sistema real el id lo asigna el servidor.
      setClientes([...clientes, { ...datos, id: Date.now() }]);
    }
    setEditando(null);
  }

  return (
    <>
      <FormularioCliente
        key={editando?.id ?? 'nuevo'}
        cliente={editando}
        alGuardar={guardar}
        alCancelar={() => setEditando(null)}
      />

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Clientes</caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Correo</th>
              <th scope="col">Tipo</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nombre}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.tipo}</td>
                <td>
                  <span className={cliente.activo ? 'insignia activo' : 'insignia'}>
                    {cliente.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="acciones">
                  <button
                    type="button"
                    className="secundario"
                    aria-label={`Editar ${cliente.nombre}`}
                    onClick={() => setEditando(cliente)}
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
