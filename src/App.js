import React, { useState, useEffect } from 'react';
import GastoForm from './components/GastoForm';
import GastoList from './components/GastoList';

function App() {
  const gastosIniciales = JSON.parse(localStorage.getItem('gastos')) || [];
  
  const [gastos, setGastos] = useState(gastosIniciales);
  const [gastoEditar, setGastoEditar] = useState(null);

  useEffect(() => {
    localStorage.setItem('gastos', JSON.stringify(gastos));
  }, [gastos]);

  const agregarGasto = (gasto) => {
    setGastos([...gastos, gasto]);
  };
  const editarGasto = (gastoEditado) => {
    const gastosActualizados = gastos.map(gasto => 
      gasto.id === gastoEditado.id ? gastoEditado : gasto
    );
    setGastos(gastosActualizados);
    setGastoEditar(null); 
  };

  const eliminarGasto = (id) => {
    const nuevosGastos = gastos.filter(gasto => gasto.id !== id);
    setGastos(nuevosGastos);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Control de Gastos</h1>
      <div className="row">
        <div className="col-md-6">
            <GastoForm 
              agregarGasto={agregarGasto} 
              editarGasto={editarGasto} 
              gastoEditar={gastoEditar} 
              setGastoEditar={setGastoEditar}
            />
        </div>
        <div className="col-md-6">
            <GastoList 
              gastos={gastos} 
              eliminarGasto={eliminarGasto} 
              setGastoEditar={setGastoEditar} 
            />
        </div>
      </div>
    </div>
  );
}

export default App;