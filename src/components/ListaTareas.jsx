import {useContador} from '../hooks/useContador';
import Tarea from './Tarea';


function ListaTareas({ tareas, onBorrar, onToggle }) {

    const {valor:clics,sumar}=useContador();

    function borrar(id) {
        sumar();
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
