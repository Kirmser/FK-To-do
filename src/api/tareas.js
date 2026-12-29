import {api} from "./cliente";

export const listar = () => 
    api.get("/tareas").then(r => r.data);

export const crear = (datos) =>
    api.post("/tareas",
        { id: Date.now(),
          texto:datos.texto,
          prioridad: datos.prioridad,
          fecha:datos.fecha,
          hecha: false
        }).then (r => r.data);

export const actualizar = (id,cambios) =>
    api.patch(`/tareas/${id}`,cambios)
    .then (r => r.data);

export const borrar =(id) =>
    api.delete(`/tareas/${id}`);
