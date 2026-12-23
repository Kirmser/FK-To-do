import {useParams,Link} from 'react-router-dom';

function Detalle({tareas}){

    const {id} = useParams();

    const tarea = tareas.find(
        t => t.id === Number(id)
    );

    if(!tarea){
        return( 
            <div>
                <p>No existe la Tarea</p>
                <Link to="/">Volver</Link>
            </div>
         );
    }

    return (
        <article>
            <h1>Detalle de la tarea</h1>
            <h2>(tarea.texto)</h2>

            <p>Prioridad: {tarea.prioridad || 'Sin prioridad'} </p>

            <p>Fecha: {tarea.fecha || 'Sin fecha'} </p>

            <p>Estado: {tarea.hecha ? 'Completada' : 'Pendiente'}</p>

            <link to="editar">Editar</link>

            <br />

            <Link to="/">Volver</Link>
        </article>
    );
}

export default Detalle;