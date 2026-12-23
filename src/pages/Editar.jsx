import { useParams, Link } from 'react-router-dom';
import FormTarea from '../components/FormTarea';

function Editar({ tareas, onEditar }) {

    const { id } = useParams();

    const tarea = tareas.find(
        t => t.id === Number(id)
    );

    if (!tarea) {
        return (
            <div>
                <p>No existe la tarea</p>
                <Link to="/">Volver</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Editar tarea</h1>

            <FormTarea
                key={tarea.id}
                inicial={tarea}
                onGuardar={datos => onEditar(tarea.id, datos)}
                textoBoton="Guardar cambios"
            />

            <Link to={`/tareas/${tarea.id}`}>
                Cancelar
            </Link>
        </div>
    );
}

export default Editar;