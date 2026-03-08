import { useState, useEffect } from "react"
import pythonIcon from "../assets/python.png"
import djangoIcon from "../assets/django.png"
import dockerIcon from "../assets/docker.png"
import backGround from "../assets/image.png"

function Stackglicth() {
    const [indiceAtual, setIndiceAtual] = useState(0);

    const stacks = [
        {
            icon: pythonIcon,
            titulo: "Desenvolvedor Python",
            descricao: "Especialista em desenvolvimento backend"
        },
        {
            icon: djangoIcon,
            titulo: "Django Expert",
            descricao: "Criação de APIs REST e aplicações web"
        },
        {
            icon: dockerIcon,
            titulo: "DevOps Docker",
            descricao: "Containerização e deploy de aplicações"
        }
    ];

    useEffect(() => {
        const intervalo = setInterval(() => {
            setIndiceAtual((indiceAnterior) => 
                (indiceAnterior + 1) % stacks.length
            );
        }, 3000); // Muda a cada 3 segundos

        return () => clearInterval(intervalo); // Limpa o intervalo ao desmontar
    }, []);

    const stackAtual = stacks[indiceAtual];

    const stackStyle = {
        fontFamily: "MinhaFonte",
        color: "black",
        textShadow: `-1px 0px 0px #f0f0f0, 
        1px -0px 0px #f0f0f0, 
        0px 1px 0 #f0f0f0, 
        0px -1px 0 #f0f0f0,
        -5px 3px #283784, 
        -8px 6px #B11313`,
    };

    const imageFundo = {
        backgroundImage: `url(${backGround})`,
        width: "100%",
        height: "100%",
    };

    return (
        <div 
            className="relative flex flex-col items-center w-full h-full justify-center mt-10 mb-10 overflow-hidden 
            sm:h-full sm:mb-0" 
            style={imageFundo}
        >
            {/* Imagem com animação de fade */}
            <img 
                key={indiceAtual} // Force re-render para animação
                src={stackAtual.icon} 
                className="w-full h-full m-2 animate-fadeIn sm:w-70 sm:h-70" 
                alt={stackAtual.titulo}
            />
            
            {/* Título com animação */}
            <a 
                style={stackStyle}
                className="text-2xl font-bold animate-slideUp"
            >
                {stackAtual.titulo}
            </a>
            
            {/* Descrição opcional */}
            <p className="text-white mt-2 animate-slideUp">
                {stackAtual.descricao}
            </p>

            {/* Indicadores de navegação */}
            <div className="flex gap-2 mt-4">
                {stacks.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setIndiceAtual(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === indiceAtual 
                                ? 'bg-red-600 w-8' 
                                : 'bg-gray-400 hover:bg-gray-300'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}

export default Stackglicth;