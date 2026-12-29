import {useState,useEffect} from 'react';
import {listar,crear} from '../api/usuarios';

function Usuarios(){
    const[usuarios,setUsuarios] =useState([]);
    const [cargando,setCargando]=useState(true);
    const [error,setError]=useState(null);
    const[nombre,setNombre] = useState('');
    const[email,setEmail]=useState('');

    useEffect(() => {
        listar()
        .then(setUsuarios)
        .catch(() => setError("No se puedo cargar"))
        .finally(() => setCargando(false));
    },[]);

    async function agregar (e){
        e.preventDefault();

        if (!nombre.trim() || !email.trim()) return;

        try{
            const nuevo= await crear ({
                nombre: nombre.trim(),
                email:email.trim()
            });

            setUsuarios(prev => [...prev,nuevo]);

            setNombre('');
            setEmail('');
             
        } catch (error){
            console.error(error);
            alert ("No se pudo crear el usuario")
        }
        
    }



    if (cargando) return <p>Cargando...</p>;
    if (error) return <p> {error} </p>;

    return(
        <div>
            <h1>Lista de Usuarios</h1>

            <form onSubmit={agregar}>
                <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
                />

                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                 />

                 <button type="submit">Agregar usuario</button>
            </form>

            <ul>
                {usuarios.map(u => (
                    <li key={u.id}>
                        {u.nombre}-{u.email}
                    </li>
                ))}
            </ul>
        </div>
     );
}

export default Usuarios;