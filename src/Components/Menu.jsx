import React, { useState } from "react";
import EstudianteForm from "./EstudianteForm";
import EstudiantesList from "./EstudiantesList";
import EstudiantesOrdenados from "./EstudiantesOrdenados";
import EstudiantesSearch from "./EstudiantesSearch";

function Menu() {
  const [opcion, setOpcion] = useState("formulario"); 
  const [estudiantes, setEstudiantes] = useState([]);

  const handleEstudianteAgregado = (nuevo) => {
    setEstudiantes([...estudiantes, nuevo]);
  };

  return (
    <div>
      <h1>Gestión de Estudiantes</h1>

      <nav>
        <button onClick={() => setOpcion("formulario")}>Registrar Estudiante</button>
        <button onClick={() => setOpcion("listar")}>Mostrar Todos</button>
        <button onClick={() => setOpcion("buscar")}>Buscar por Promedio</button>
        <button onClick={() => setOpcion("ordenar")}>Ordenar por Promedio</button>
      </nav>

      <hr />

      {opcion === "formulario" && (
        <EstudianteForm onEstudianteAgregado={handleEstudianteAgregado} />
      )}

      {opcion === "listar" && <EstudiantesList estudiantes={estudiantes} />}

      {opcion === "buscar" && <EstudiantesSearch estudiantes={estudiantes} />}

      {opcion === "ordenar" && <EstudiantesOrdenados estudiantes={estudiantes} />}
    </div>
  );
}

export default Menu;
