import Botao from "./Button"

function Guia(params) {
    return(
        <div className="relative flex justify-evenly mt-6 border border-amber-50 md:mt-10">
            <Botao conteudo='Projeto' href='#projectCard'/>
            <Botao conteudo='Contato' href='#contato'/>
        </div>
    )
}

export default Guia