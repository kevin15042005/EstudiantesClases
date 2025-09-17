import React, { useState } from "react";

function EstudiantesSearch({ estudiantes }) {
  const [minPromedio, setMinPromedio] = useState("");
  
  const filtrados = estudiantes.filter(
    (est) => est.getPromedio() >= parseFloat(minPromedio || 0)
  );

  return (
    <div>
      <h2>Buscar Estudiantes por Promedio</h2>
      <input
        type="number"
        placeholder="Promedio mínimo"
        value={minPromedio}
        onChange={(e) => setMinPromedio(e.target.value)}
      />

      <ul>
        {filtrados.length > 0 ? (
          filtrados.map((est, index) => (
            <li key={index}>
              <strong>{est.nombre}</strong> - Promedio:{" "}
              {est.getPromedio().toFixed(2)}
            </li>
          ))
        ) : (
          <li>No se encontraron estudiantes</li>
        )}
      </ul>
    </div>
  );
}

export default EstudiantesSearch;
