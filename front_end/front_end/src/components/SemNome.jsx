

function SemNome() {

    const stackStyle = {
        fontFamily: 'MinhaFonte',
        width: '20px',
        color: 'black',
        textShadow:`
            -2px 1px #283784, 
            -3px 2px #B11313
            `,
    };

    // const textShadow = `
    //         textShadow:`
    //         -2px 1px #283784, 
    //         -3px 2px #B11313
    //         `,
    // `

    return(
        <div className="relative flex justify-center align-center w-full border border-red-600 mt-10 mb-2">
            <div className=" MinhaFonte flex w-full bg-[#283784] h-16 items-center justify-around text-[12px]">
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313] text-shadow-[-2px 1px #283784]" >HTML5</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313] text-shadow-[-2px 1px #283784]" >CSS</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313] text-shadow-[-2px 1px #283784]" >Python</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313]  text-shadow-[-2px 1px #283784]" >ApiRest</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313]  text-shadow-[-2px 1px #283784]" >Django</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313]  text-shadow-[-2px 1px #283784]" >Docker</div>
                <div className="font-[Minhafonte] text-black w-\[20px\] text-shadow-[-1px_1px_#B11313]  text-shadow-[-1px 1px #283784]" >React</div>
            </div>
        </div>

    )
}

export default SemNome