import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from "./components/Navbar";
import Herois from './sections/Herois';
import SobreMim from './sections/SobreMim';
import SemNome from "./components/SemNome" ;
import Carrossel from './sections/Projetos';
import ProjetosLink from './components/ProjectCard';
import Contatos from './sections/Contatos'
import Guia from './components/Guia'

function App() {

  return (
    <div className="MinhaFonte min-h-screen bg-black text-white">
      <Navbar />
      <Herois />
      <Guia />
      <SemNome />
      <SobreMim />
      <ProjetosLink />
      <Carrossel />
      <Contatos />
    </div>
  )
}

export default App
