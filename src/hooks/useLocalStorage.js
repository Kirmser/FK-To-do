import { useState, useEffect } from 'react';

export function useLocalStorage(clave, inicial) {

    const [valor, setValor] = useState(() => {

        const guardado = localStorage.getItem(clave);

        return guardado
            ? JSON.parse(guardado)
            : inicial;
    });

    useEffect(() => {
        const texto = JSON.stringify(valor);
        localStorage.setItem(clave, texto);
    }, [clave, valor]);

    return [valor, setValor];
}