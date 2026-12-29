import {api} from './cliente';

export const listar = () =>
    api.get('/usuarios').then(r => r.data);

export const crear = (datos) => 
    api.post('/usuarios',{
        id:Date.now(),
        nombre: datos.nombre,
        email:datos.email
    }).then(r => r.data);