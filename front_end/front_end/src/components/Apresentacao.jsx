import { useEffect, useRef, useState } from "react";
import { useLayoutEffect } from "react";
import tamanhoTela from "../hooks/useWindowSize";
import Bola from "./Bolas";

function Apresentacao() {
  const palcoRef = useRef(null);
  const {largura, altura} = tamanhoTela();
  const [ativo, setAtivo] = useState(false);
  const [elementos, setElementos] = useState([]);
  const [dim, setDim] = useState({ w: 0, h: 0 });

  const nomeStyle = {
    color: "white",
    fontSize: "15px",
    fontFamily: "MinhaFonte",
    textShadow:` -1px 0px 0px #f0f0f0, 
    1px -0px 0px #f0f0f0, 
    0px 1px 0 #f0f0f0, 
    0px -1px 0 #f0f0f0
    `,
    WebkitTextStrokeWidth: "1px",
    WebkitTextStrokeColor: "#B11313",
  };


  function criarEstilo(largura) {
    console.log(largura)
    let tamanhoFonte = 15;
    if (largura < 768) {
      tamanhoFonte = 20;
    } else if (largura >= 768 && largura < 1024) {
      tamanhoFonte = 30;
    } else if (largura >= 1024) {
      tamanhoFonte = 50;
    }

    const apresentacaoStyle = {
      fontFamily: "MinhaFonte",
      fontSize: `${tamanhoFonte}px`,

      WebkitTextStrokeWidth: "1px",
      WebkitTextStrokeColor: "#B11313",
    }

    return apresentacaoStyle
  }
  
   
  // a cada 1 segundo faça...
  // setInterval(( ) => {
  //   console.log("ok");
  // }, 1000); 

  //Após 1,5 segundo faça...
  // setTimeout(()=>{
  //   useEffect(()=>{
  //     setAtivo(true)
  //   },[])
  // }, 1500)

  // setTimeout(()=>{

  // }, 1500)

  function criarElementos(qtde = 20) {
    setElementos(
      Array.from({ length: qtde }, () => ({
        id: crypto.randomUUID(),
      }))
    );
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setElementos([]);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);


  useLayoutEffect(() => {
    if (!palcoRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setDim({ w: width, h: height });
    });

    observer.observe(palcoRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(()=>{
    setTimeout(()=>{
      setAtivo(true)
      criarElementos();
    }, 3000)
  },[])

  function Titulos({nome, style, className}) {
    return(
        <span className={className} data-text={nome} style={style}>
          {nome}
        </span>
    )
  }

  return (
    <div
      ref={palcoRef}
      className="flex flex-col relative align-center justify-center gap-4 overflow-hidden
      xl:w-full xl:h-full"
    >
      <h1 className=" flex relative justify-center align-center ">

        {ativo ? <Titulos nome={"GABRIEL OLIVEIRA"} style={criarEstilo(largura)} className={"nome text-xs md:text-lg xl:text-xl"}/> : ""}

        {/* {ativo ? <Titulos nome={"OLIVEIRA"} style={criarEstilo(70)} className={"frame-last-name"}/> : ""} */}

      </h1>

      <h2 className="text-[30px] flex relative justify-center align-center text-gray-300">

        {ativo ? <Titulos nome={"Desenvolvedor De Software"} style={nomeStyle} className={""}/> : ""}

        {/* {ativo ? <Titulos nome={" Software "}  style={nomeStyle} className={""}/> : ""} */}

      </h2>

      <h3 className="padding  text-gray-400">Especializado em desenvolvimento back-end e criação de aplicações web modernas e escaláveis</h3>

      {elementos.map((b) => (
        <Bola 
          palcoWidth={dim.w}
          palcoHeight={dim.h}
          key={b.id}/>
      ))}
      
    </div>
  );
}

export default Apresentacao
