import pythonIcon from "../assets/python.png"
import djangoIcon from "../assets/django.png"
import dockerIcon from "../assets/docker.png"
import backGround from "../assets/image.png"


function Stack(params) {

    const stackStyle = {
        fontFamily: "MinhaFonte",
        color: "black",
        textShadow:` -1px 0px 0px #f0f0f0, 
        1px -0px 0px #f0f0f0, 
        0px 1px 0 #f0f0f0, 
        0px -1px 0 #f0f0f0,

        -5px 3px #283784, 
        -8px 6px #B11313
        `,

    }

    const imageFundo = {
        backgroundImage: `url(${backGround})`,
        width: "100%",
        height: "100%",
    }


    return(
        <div className="relative flex items-start w-full justify-center mt-20 mb-20" style={imageFundo}>
            <ul className="MinhaFonte  ">
                <li className="flex MinhaFonte items-center gap-1">
                    <img src={pythonIcon} className="w-5 h-5 m-2" />
                    <p className="text-1xl text-nowrap MinhaFonte">Software Developer</p>
                </li>
                <li className="flex items-center gap-2">
                    <img src={djangoIcon} className="w-5 h-5  m-2" />
                    <p className="text-1xl text-nowrap MinhaFonte">Back-end Developer</p>
                </li>
                <li className="flex items-center gap-3">
                    <img src={djangoIcon} className="w-5 h-5  m-2" />
                    <p className="text-1xl text-nowrap MinhaFonte">API Rest com Django</p>
                </li>
                <li className="flex items-center gap-3">
                    <img src={dockerIcon} className="w-5 h-5  m-2" />
                    <p className="text-1xl text-nowrap MinhaFonte">WebSite Development</p>
                </li>



            </ul>
        </div>
    )
}

export default Stack