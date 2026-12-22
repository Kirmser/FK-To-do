import { useState } from 'react';
import Tarea from './Tarea';
import {useEffect} from 'react';

function ListaTareas({ tareas, onBorrar, onToggle }) {

    const [clics, setClics] = useState(0);

    



    function borrar(id) {
        setClics(clics + 1);
        onBorrar(id);
    }

    return (
        <>
            <p>{clics} clics en Borrar</p>

            {tareas.length === 0 ? (
                <p>Sin tareas</p>
            ) : (
                <ul>
                    {tareas.map(tarea => (
                        <Tarea
                            key={tarea.id}
                            tarea={tarea}
                            onBorrar={() => borrar(tarea.id)}
                            onToggle={() => onToggle(tarea.id)}
                        />
                    ))}
                </ul>
            )}
        </>
    );
}

export default ListaTareas;
