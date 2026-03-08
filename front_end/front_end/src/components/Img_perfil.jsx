import perfilImg from "../assets/Gemini_Generated_Image_s7rx1as7rx1as7rx.png"

function ImgPerfil() {

    const imgStyle = {
        backgroundImage : `url(${perfilImg})`
    }

    return(
        <div
        className="relative flex justify-center w-30 h-30 bg-cover bg-center  rounded-full
        md:h-50 md:w-50
        xl:h-70 xl:w-80"
        style={{ backgroundImage: `url(${perfilImg})` }}
        />
    
    )
}

export default ImgPerfil