import { alfabeto } from "../data/palavras";

export default function Teclado({ chutarLetra, letrasChutadas }) {
    return (
        <div className="teclado-container">
            {
                alfabeto.map((letra) => {
                    const jaChutou = letrasChutadas.includes(letra);

                    return (
                        <button
                            key={letra}
                            onClick={() => {chutarLetra(letra)}}
                            className={`tecla ${jaChutou? 'tecla-desabilitada' : ''}`}
                        >
                            {letra}
                        </button>
                    )
                })
            }
        </div>
    )
}