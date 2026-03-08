import { useEffect, useState, useRef } from "react"; 



function Carrossel() {
  
  const [data, setData] = useState([]);  
  const carrossel = useRef(null);

  useEffect(()=>{
    fetch('http://127.0.0.1:8000/api/projetos/')
    .then((response)=> response.json())
    .then(setData)
  }, [])

  const handleLeftClick = (e) =>{
    e.preventDefault();
    carrossel.current.scrollLeft -= carrossel.current.offsetWidth;
  }

  const handleRightClick = (e) =>{
    e.preventDefault();
    carrossel.current.scrollLeft += carrossel.current.offsetWidth;
  }

  if (!data || !data.length) return null;

  return(
    <div className="projeto_main relative flex align-center justify-center w-full mt-15 md:mt-5">

        <div className="carrossel_cont relative flex align-center mt-10 w-full m-4 justify-between">

          <div className="carrossel" ref={carrossel}>
              {data.map((item)=>{

              const{id, titulo, descricao, tecnologia, link} = item  

              return(
                  <div className="item" key={id}>
                      <div className="image h-65">
                          <img src="../static/images/Miranhagif.gif" alt={name} />
                      </div>
                      <h2 className="text-[#B11313]">Titulo: {titulo}</h2>
                      <p className="text-[#B11313]">Descrição: {descricao}</p>
                      <p className="text-[#B11313]">{tecnologia}</p>
                      {link && <a href={link} className="text-[#B11313]">Ver projeto</a>}
                  </div>
              )
              })}
          </div>
        </div>

    </div>

  )
}


export default Carrossel