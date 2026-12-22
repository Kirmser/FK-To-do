function Tarea({ tarea, onBorrar, onToggle }) {

    return (
        <li>
            <input
                type="checkbox"
                checked={tarea.hecha}
                onChange={onToggle}
            />

            <span className={tarea.hecha ? 'tachado' : ''}>
                {tarea.texto}
            </span>

            <button onClick={onBorrar}>
                Borrar
            </button>
        </li>
    );
}

export default Tarea;