function NewTask({texto,onCambio,onAgregar}){
    return(
        <div>
            <input type="text"
            value={texto}
            onChange={e => onCambio(e.target.value)}
            placeholder="Nueva Tarea"
            />

        <button onClick={onAgregar}>
            Agregar
        </button>
    </div>
    );
    }
    export default NewTask;
        