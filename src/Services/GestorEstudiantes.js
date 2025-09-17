import Estudiante from "../models/Estudiante.js";

export class GestorEstudiantes {
    constructor(){
        this.estudiantes = [];
    }

    agregarEstudiante(estudiante){
        this.estudiantes.push(estudiante);
    }

    obtenerEstudiantes(){
        return this.estudiantes;
    }

    buscarPromedio(limite){
        return this.estudiantes.filter(e => e.getPromedio() >= limite);
    }

    ordenarPorPromedio(){
        return [...this.estudiantes].sort((a,b)=> b.getPromedio() - a.getPromedio());
    }

    hayEstudiantes(){
        return this.estudiantes.length > 0;
    }
}
