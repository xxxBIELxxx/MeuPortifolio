import React from 'react';

function Botao({conteudo, href}) {
  return (
    <div>
      <a 
        href={href} 
        className="relative flex MinhaFonte text-black w-20 h-10 rounded-xl bg-[#B11313] items-center justify-center hover:bg-red-600/10 transition-all duration-300 cursor-pointer md:w-40 md:h-10">
        {conteudo}
      </a>
    </div>

  );
}

export default Botao

