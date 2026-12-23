import FormTarea from '../components/FormTarea';
import {Link} from 'react-router-dom';

function Nueva({onAgregar}){

    return(
        <div>
            <h1>Nueva Tarea</h1>

            <FormTarea
                textoBoton="Agregar"
                onGuardar={onAgregar}
            />

            <Link to="/">Volver</Link>
        </div>
    );
}

export default Nueva;

