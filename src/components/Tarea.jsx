import {useState} from 'react';

function Tarea ({tarea}){
    const [hecha,sethecha]=useState(tarea.hecha);

    return(
        <li>
            <span className={hecha ? 'tachado':''}>{tarea.texto}</span>

            <button onClick={()=> sethecha(!hecha)}>
                {hecha ? 'Desmarcar' : 'Completar'}
                </button>
        </li>
    );
}

export default Tarea;