import { useState, useEffect } from 'react';
import ListaTareas from './components/ListaTareas';
import Lenguaje from './components/Lenguaje';
import {useLocalStorage} from './hooks/useLocalStorage';
import {Routes,Route,Link,useNavigate} from 'react-router-dom';
import Detalle from './pages/Detalle';
import Nueva from './pages/Nueva';
import Editar from './pages/Editar'
import Layout from './components/Layout';
import NoEncontrado from './pages/NoEncontrado';



export function AppTodo() {

    const [tareas, setTareas] = useLocalStorage('tareas',[
        { id: 1, texto: "Estudiar React", hecha: false },
        { id: 2, texto: "Practicar JavaScript", hecha: false },
        { id: 3, texto: "Terminar el proyecto", hecha: false },
        { id: 4, texto: "Leer un libro", hecha: false },
        { id: 5, texto: "Hacer ejercicio", hecha: false }
    ]);

    const navigate=useNavigate();
    

   function agregar(datos) {
    setTareas(prev => [...prev, {
        id: Date.now(),
        texto: datos.texto,
        prioridad: datos.prioridad,
        fecha:datos.fecha,
        hecha: false
    }]);

    navigate('/');
}

    function borrar(id) {
        setTareas(tareas.filter(t => t.id !== id));
    }

    function toggle(id) {
        setTareas(tareas.map(t =>
            t.id === id ? { ...t, hecha: !t.hecha } : t
        ));
    }

    function editar (id,datos){
        setTareas(prev => prev.map(t =>
        t.id === id ? { ...t, ...datos } : t
    ));

    navigate (`/tareas/${id}`);
    }

    const tareasPendientes=
    tareas.filter(t => !t.hecha);
    const tareasCompletas=
    tareas.filter(t => t.hecha);

    const pendientes = tareasPendientes.length;

    useEffect(() => {
      document.title = `${pendientes} tareas pendientes`;},[pendientes]);
    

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

                <Route path="/*" element={<AppTodo />} />

            </Route>
        </Routes>
    );
}