import React, { useState, useEffect } from 'react';


const GastoForm = ({ agregarGasto, editarGasto, gastoEditar, setGastoEditar }) => {
  const [gasto, setGasto] = useState({
    descripcion: '',
    categoria: '',
    monto: '',
    fecha: ''
  });

  const [error, setError] = useState(false);

  useEffect(() => {
    if (gastoEditar) {
      setGasto(gastoEditar); 
    } else {
      setGasto({ descripcion: '', categoria: '', monto: '', fecha: '' });
    }
  }, [gastoEditar]);

  const handleChange = (e) => {
    setGasto({
      ...gasto,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (gasto.descripcion.trim() === '' || gasto.monto <= 0) {
      setError(true);
      return;
    }
    setError(false);

    if (gastoEditar) {
      editarGasto(gasto);
    } else {

      const nuevoGasto = { ...gasto, id: Date.now() };
      agregarGasto(nuevoGasto);
    }

    setGasto({ descripcion: '', categoria: '', monto: '', fecha: '' });
  };
  const cancelarEdicion = () => {
    setGastoEditar(null);
    setGasto({ descripcion: '', categoria: '', monto: '', fecha: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <h4>{gastoEditar ? 'Editar Gasto' : 'Agregar Nuevo Gasto'}</h4>
      
      {error && <p className="text-danger">Campos inválidos.</p>}
      
      <div className="mb-3">
        <label>Descripción</label>
        <input 
          type="text" name="descripcion" className="form-control"
          value={gasto.descripcion} onChange={handleChange}
        />
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label>Categoría</label>
          <select name="categoria" className="form-select" value={gasto.categoria} onChange={handleChange}>
            <option value="">-- Seleccione --</option>
            <option value="Alimentación">Alimentación</option>
            <option value="Transporte">Transporte</option>
            <option value="Ocio">Ocio</option>
            <option value="Varios">Varios</option>
          </select>
        </div>

        <div className="col-md-4 mb-3">
          <label>Monto</label>
          <input type="number" name="monto" className="form-control" value={gasto.monto} onChange={handleChange}/>
        </div>

        <div className="col-md-4 mb-3">
          <label>Fecha</label>
          <input type="date" name="fecha" className="form-control" value={gasto.fecha} onChange={handleChange}/>
        </div>
      </div>

      <button type="submit" className="btn btn-primary w-100">
        {gastoEditar ? 'Guardar Cambios' : 'Agregar Gasto'}
      </button>
      
      {gastoEditar && (
        <button type="button" className="btn btn-secondary w-100 mt-2" onClick={cancelarEdicion}>
          Cancelar
        </button>
      )}
    </form>
  );
};

export default GastoForm;