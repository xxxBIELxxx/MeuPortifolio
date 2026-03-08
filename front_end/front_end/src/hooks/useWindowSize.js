import { useState, useEffect } from 'react';

function tamanhoTela(params) {
    const [ tamanhoTela, setTamanhodaTela ] = useState({
        largura: window.innerWidth,
        altura:window.innerHeight,
    });

    useEffect(()=>{
        function redimensionar(params) {
            setTamanhodaTela({
                largura: window.innerWidth,
                altura: window.innerHeight,
            })
        }
    
        window.addEventListener('resize', redimensionar);

        return () => window.removeEventListener('resize', redimensionar)

    }, []);

    return tamanhoTela;
}

export default tamanhoTela
