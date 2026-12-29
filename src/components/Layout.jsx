import {Link,Outlet} from 'react-router-dom';

function Layout(){
    return (
        <main>
            <header>
                <nav>
                    <Link to="/">Inicio</Link>
                    {'|'}
                    <Link to="/tareas/nueva">Nueva tarea</Link>
                    {' | '}
                    <Link to="/lenguajes">Lenguajes</Link>
                    {' | '}
                    <Link to="/usuarios">Usuarios</Link>
                </nav>
            </header>

            <Outlet/>
        </main>
    );
}

export default Layout;