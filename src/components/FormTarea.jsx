import {useState} from 'react';

function FormTarea({inicial = {},onGuardar,textoBoton="Guardar"}) {
    const [form,setForm] = useState({
        texto:inicial.texto || '',
        prioridad: inicial.prioridad || 'media',
        fecha: inicial.fecha || ''
    });

    const[error,setError]= useState('');

    function cambiar(e) {
    const { name, value } = e.target;

    setForm(prev => ({
        ...prev,
        [name]: value
    }));
}

   async function enviar(e){
        e.preventDefault();

        const limpio = form.texto.trim();

        if(!limpio){
            return setError("Es Obligatorio");
        }

        if(limpio.length > 100){
            return setError("Maximo 100 caracteres");
        }

        setError('');

        const guardado = await onGuardar({
            ...form,
            texto:limpio
        });

        if(guardado === false) return;

        setForm({
            texto: '',
            prioridad: 'media',
            fecha: ''
        });
    }

    return(
        <form onSubmit={enviar}>
            <input
            name="texto"
            value={form.texto}
            onChange={cambiar}
            placeholder="Nueva tarea"
            />

        {error && <p className="error">{error}</p>}

        <select
            name="prioridad"
            value={form.prioridad}
            onChange={cambiar}
            >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
        </select>

        <input
        type="date"
        name="fecha"
        value={form.fecha}
        onChange={cambiar}
        />

        <button type="submit">{textoBoton}</button>
        </form>

    );

}

export default FormTarea;