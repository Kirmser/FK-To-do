import {useState,useEffect} from 'react';
import {listar,crear,actualizar,borrar} from '../api/tareas';

export function useTareas(){
    const [tareas,setTareas]=useState([]);
    const [cargando,setCargando]=useState(true);
    const [error,setError]=useState(null);
    
    useEffect(() => {
        listar()
        .then(setTareas)
        .catch(() => setError("No se pudo cargar"))
        .finally(()=> setCargando(false));
    },[]);

    async function agregar(datos){
        const nueva = await crear (datos);

        setTareas(prev =>[...prev,nueva]);
    }

    async function editar(id,datos){
        const editada = await actualizar (id,datos);

        setTareas(prev => prev.map(t =>
            t.id === id ? editada: t
        ));
    }

    async function toggle(id){
        const tarea = tareas.find(t => t.id === id);

        if (!tarea) return;

        await editar (id,{hecha: !tarea.hecha});

    }

     async function eliminar(id){
        await borrar(id)

        setTareas(prev => prev.filter(t=> t.id !== id ));
       
    }

    return{
        tareas,
        cargando,
        error,
        agregar,
        editar,
        toggle,
        eliminar
    };
}


