import React from 'react'

function EstudiantesOrdenados({estudiantes}) {
    if(!estudiantes || estudiantes.length === 0) {
        return <div>No hay estudiantes disponibles</div>
    }
    const ordenados = [...estudiantes].sort((a,b)=>b.getPromedio() - a.getPromedio())
     
  
  return (
    <>
    <div>Estudiantes Ordenados</div>
    <ul>
        {ordenados.map((est, index)=>(
            <li key={index}><strong>{est.nombre}</strong>- Promedio:{""}{est.getPromedio().toFixed(2)}</li>
        ))}
    </ul>
    </>
  )
}

export default EstudiantesOrdenados