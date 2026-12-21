import Tarea from './Tarea';

function ListaTareas({tareas}){
    if (tareas.length === 0){
        return <p>sin tareas</p>;
    }

    return(
        <ul>
            {tareas.map(tarea => (
                <Tarea key={tarea.id} tarea={tarea}/>))}  
        </ul>
    );
}

export default ListaTareas;

