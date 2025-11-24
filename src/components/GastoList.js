import React from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';

const GastoList = ({ gastos, eliminarGasto, setGastoEditar }) => {
  return (
    <div className="card p-3">
      <h4>Listado de Gastos</h4>
      {gastos.length === 0 ? (
        <p className="text-center">No hay gastos registrados</p>
      ) : (
        <ul className="list-group">
          {gastos.map((gasto) => (
            <li key={gasto.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <span className="fw-bold">{gasto.descripcion}</span> <br/>
                <small className="text-muted">{gasto.categoria} - {gasto.fecha}</small>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-primary rounded-pill me-3">${gasto.monto}</span>

                <button 
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setGastoEditar(gasto)}
                >
                  <FaEdit />
                </button>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => eliminarGasto(gasto.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GastoList;