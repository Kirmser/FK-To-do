import { useState, useEffect } from 'react';
import ListaTareas from './components/ListaTareas';
import Lenguaje from './components/Lenguaje';
import {Routes,Route,Link,useNavigate} from 'react-router-dom';
import Detalle from './pages/Detalle';
import Nueva from './pages/Nueva';
import Editar from './pages/Editar'
import Layout from './components/Layout';
import NoEncontrado from './pages/NoEncontrado';
import {useTareas} from './hooks/useTareas';
import Usuarios from './pages/Usuarios';



export function AppTodo() {

    const {
    tareas,
    cargando,
    error,
    agregar: crearTarea,
    editar: editarTarea,
    toggle: toggleTarea,
    eliminar
} = useTareas();

    const navigate=useNavigate();
    

   async function agregar(datos) {
    try{
        await crearTarea(datos);
        navigate('/');
        return true;
    }catch(error){
        console.error("Error al agregar: ",error)
        alert("no se pudo agregar");
        return false;
    }
}

    async function borrar(id) {
        try{
            await eliminar(id);
        }catch{
            alert ("No se puede Borrar");
        }
    }

    async function toggle(id) {
        try{
            await toggleTarea(id);
        } catch {
            alert ("no se pudo actualizar")
        }
    }

    async function editar (id,datos){
        try{
            await editarTarea(id,datos);
            navigate(`/tareas/${id}`);
            return true;
        } catch{
            alert ("no se pudo editar");
            return false;
        }
    }

    const tareasPendientes=
    tareas.filter(t => !t.hecha);
    const tareasCompletas=
    tareas.filter(t => t.hecha);

    const pendientes = tareasPendientes.length;

    useEffect(() => {
      document.title = `${pendientes} tareas pendientes`;},[pendientes]);

    if (cargando) return <p>Cargando...</p>;
    if (error) return <p>{error}</p>;

    return (
        <Routes>

            <Route path="/" element={
        <div>
            <h1>Lista de tareas</h1>

            <Reloj/>

            <Link to="/tareas/nueva">Nueva Tarea</Link>

            <h2>Tareas Pendientes</h2>

            <ListaTareas
                tareas={tareasPendientes}
                onBorrar={borrar}
                onToggle={toggle}
            />

            <h2>Tareas Completas</h2>

            <ListaTareas
              tareas={tareasCompletas}
              onBorrar={borrar}
              onToggle={toggle}
              />
        </div>

         }/>

          <Route
    path="/tareas/nueva"
    element={<Nueva onAgregar={agregar} />}
        />
            <Route 
                path="/tareas/:id" 
                element={<Detalle tareas={tareas} />}
            />

         <Route
    path="/tareas/:id/editar"
    element={<Editar tareas={tareas} onEditar={editar} />}
    />
    <Route path="*" element={<NoEncontrado />} />
        </Routes>
    );
}


function Reloj() {

    const [hora, setHora] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => clearInterval(id);
    }, []);

    return <p>{hora.toLocaleTimeString()}</p>;
}


function App() {

    const [lenguajes, setLenguajes] = useState([
        { id: 1, nombre: "Java", likes: 0 },
        { id: 2, nombre: "Python", likes: 0 },
        { id: 3, nombre: "JavaScript", likes: 0 }
    ]);

    function darLike(id) {
        setLenguajes(prev =>
            prev.map(l =>
                l.id === id
                    ? { ...l, likes: l.likes + 1 }
                    : l
            )
        );
    }

    function reiniciar() {
        setLenguajes(prev =>
            prev.map(l => ({ ...l, likes: 0 }))
        );
    }

    const total = lenguajes.reduce(
        (suma, l) => suma + l.likes, 0
    );

    useEffect(() => {
        document.title = `${total} likes`;
    }, [total]);

    return (
        <div>
            <h1>Lista de lenguajes</h1>

            <ul>
                {lenguajes.map(l => (
                    <Lenguaje
                        key={l.id}
                        nombre={l.nombre}
                        likes={l.likes}
                        onLike={() => darLike(l.id)}
                    />
                ))}
            </ul>

            <button onClick={reiniciar}>Reiniciar</button>
        </div>
    );
}

export default function Principal() {

    return (
        <Routes>
            <Route element={<Layout />}>

                <Route path="/lenguajes" element={<App />} />
                <Route path="/usuarios" element={<Usuarios />} />
                <Route path="/*" element={<AppTodo />} />

            </Route>
        </Routes>
    );
}