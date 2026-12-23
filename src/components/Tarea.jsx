import {Link} from 'react-router-dom';

function Tarea({ tarea, onBorrar, onToggle }) {

    return (
        <li>
            <input
                type="checkbox"
                checked={tarea.hecha}
                onChange={onToggle}
            />

            <Link
                to={`/tareas/${tarea.id}`}
                className={tarea.hecha ? 'tachado' : ''}
                >
                    {tarea.texto}
                </Link>

            <p>Prioridad:{tarea.prioridad || 'sin prioridad'} </p>
            <p>Fecha: {tarea.fecha || 'sin fecha'} </p>

            <button onClick={onBorrar}>
                Borrar
            </button>
        </li>
    );
}

export default Tarea;