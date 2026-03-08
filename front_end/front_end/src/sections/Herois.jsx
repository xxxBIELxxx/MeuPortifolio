import ImgPerfil from "../components/Img_perfil"
import Apresentacao from "../components/Apresentacao"

function Herois() {
    return (
        <section className=" relative w-full h-96 mt-10 bg-black flex flex-col items-center justify-center px-2
         md:h-70 md:px-12 md:flex md:relative md:flex-row ">
            <div className="flex relative items-center top-1 justify-center mt-0 w-full
            md:h-">
                <ImgPerfil />
            </div>

            <div className="flex mt-5px items-center justify-center w-full
            xl:h-full xl:w-full">
                <Apresentacao />
            </div>
        </section>
    )
}

export default Herois