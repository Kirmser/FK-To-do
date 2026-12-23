import { useState } from 'react';

export function useContador(inicial=0){
    const [valor,setValor]= useState(inicial);
    const sumar = () => setValor(v => v+1);
    const reiniciar = () => setValor(inicial);
    return {valor,sumar,reiniciar};
}



