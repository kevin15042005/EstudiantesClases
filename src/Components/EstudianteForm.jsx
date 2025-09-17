import React, { useState } from "react";
import Estudiante from "../models/Estudiante.js";
import { GestorEstudiantes } from "../Services/GestorEstudiantes.js";

function EstudianteForm({ onEstudianteAgregado }) {
  const [nombre, setNombre] = useState("");
  const [calificaciones, setCalificaciones] = useState([""]);

  const gestor = new GestorEstudiantes();

  const agregarCampo = () => {
    setCalificaciones([...calificaciones, ""]);
  };

  const handleCalificacionChange = (index, value) => {
    const nuevas = [...calificaciones];
    nuevas[index] = value;
    setCalificaciones(nuevas);
  };

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(!nombre.trim()){
        alert("El nombre es obligatorio");
        return;
    }
    const notas  = calificaciones.map((n)=>parseFloat(n)).filter((n)=>!isNaN(n))
    if(notas.length === 0){
        alert("Debe agregar al menos una calificacion valida");
        return;
    }
    //Crear el estudiantes y guardarlo

    const estudiante  = new Estudiante(nombre,notas)
    gestor.agregarEstudiante(estudiante)
    if(onEstudianteAgregado){
        onEstudianteAgregado(estudiante)
    }
    setNombre("")
    setCalificaciones([""])
  }

  return (
    <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre</label>
          <input 
            type="text" 
            placeholder="nombre" 
            value={nombre} 
            onChange={(e)=>setNombre(e.target.value)} 
          />
        </div>

        <div>
          <label>Notas</label>
          {calificaciones.map((calificacion, index)=>(
              <input 
                key={index} 
                type="text" 
                value={calificacion} 
                onChange={(e)=>handleCalificacionChange(index,e.target.value)} 
              />
          ))}
        </div>

        <div>
          <button type="button" onClick={agregarCampo}>Agregar Nota</button>
        </div>

        <button type="submit">Agregar Estudiante</button>
    </form>
  );
}

export default EstudianteForm;
