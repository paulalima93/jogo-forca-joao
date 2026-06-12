export default function PalavraEscondida({palavra, letrasChutadas}){
    return(
        <div style={{ fontSize: '2rem', letterSpacing: '8px', margin: '20px 0', textAlign: 'center' }}>
            {palavra.split("").map((letra, index) => {
                if(letra === " "){
                    return <span key={index} style={{margin: '0 10px'}}> </span>
                }

                return (
                    <span key={index}>
                        {letrasChutadas.includes(letra) ? letra : "_"}
                    </span>
                )
            })}
        </div>
    )
}