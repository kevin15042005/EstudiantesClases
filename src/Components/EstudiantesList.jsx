function EstudiantesList({ estudiantes }) {
  if (!estudiantes || estudiantes.length === 0) {
    return <div>No hay estudiantes disponibles</div>;
  }

  return (
    <>
      <div>Listado Estudiantes</div>
      <ul>
        {estudiantes.map((est, index) => (
          <li key={index}>
            <strong>{est.nombre}</strong>: {est.calificaciones.join(", ")}
          </li>
        ))}
      </ul>
    </>
  );
}

export default EstudiantesList;
