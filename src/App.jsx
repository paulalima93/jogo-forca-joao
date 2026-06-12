import { useState } from 'react'
import Teclado from './components/Teclado'
import PalavraEscondida from './components/PalavraEscondida'
import Forca from './components/Forca'
import { listaPalavras } from './data/palavras'
import './App.css'

function App() {
  const [palavraAtual, setPalavraAtual] = useState(() => listaPalavras[Math.floor(Math.random() * listaPalavras.length)])

  const [letrasChutadas, setLetrasChutadas] = useState([]);

  const [mostrarDica, setMostrarDica] = useState(false);

  const chutar = (letra) => {
    if (!letrasChutadas.includes(letra)) {
      setLetrasChutadas(prev => [...prev, letra])
    }
  }

  const maxErros = 6;
  const erros = letrasChutadas.filter(l => !palavraAtual.palavra.includes(l)).length;

  const letrasParaAdivinhar = palavraAtual.palavra.replace(/ /g, "").split("");
  const ganhou = letrasParaAdivinhar.every(l => letrasChutadas.includes(l));
  const perdeu = erros >= maxErros

  let estado = true;

  if (ganhou || perdeu) {
    estado = false;
  }

  const reiniciar = () => {
    setPalavraAtual(listaPalavras[Math.floor(Math.random() * listaPalavras.length)])
    setLetrasChutadas([])
    setMostrarDica(false)
  }

  return (
    <div className='app-container'>
      <div className='card-jogo'>
        <h1>Jogo da Forca</h1>

        <div className='layout-jogo'>
          <div className='painel-esquerdo'>
            <h3>Erros: {erros}/{maxErros}</h3>
            <Forca erros={erros} />
          </div>
          <div className='painel-direito'>


            <div className='area-dica'>
              {!mostrarDica ? (
                <button className='btn-dica' onClick={() => setMostrarDica(true)}> Ver dica</button>
              ) : (
                <p className='texto-dica'> <strong>Dica:</strong> {palavraAtual.dica} </p>
              )}
            </div>


            {ganhou && <h2>Você venceu!</h2>}
            {perdeu && <h2>Você perdeu! A palavra secreta era: {palavraAtual.palavra}</h2>}

            <PalavraEscondida palavra={palavraAtual.palavra} letrasChutadas={letrasChutadas} />
            {estado && <Teclado chutarLetra={chutar} letrasChutadas={letrasChutadas} />}

            {(ganhou || perdeu) && (
              <button className='btn-reiniciar' onClick={reiniciar}> Jogar Novamente </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
