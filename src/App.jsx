import ListaTareas from './components/ListaTareas';

function app(){
  const tareas = [
    {id:1,texto:"Estudiar",hecha:false},
    {id:2,texto:"Desayunar",hecha:false},
    {id:3,texto:"Pasear al perro",hecha:false},
    {id:4,texto:"Arreglar la cama",hecha:false},
    {id:5,texto:"Preparar la comida",hecha:false}
  ]

  return(
    <div>
<h1>To do list</h1>
<ListaTareas tareas={tareas}/>
    </div>
  );
}

export default app;