import GraficoLinhas from '../assets/GraficoLinhas.png'

const GraficoLinha = () => {
    return (
        <div className="card card-esq" id="grafico_linha">
            <h3>Gráfico de crescimento do acesso ao longo do tempo</h3>
            <img
                src={GraficoLinhas}
                width="90%"
                alt="Gráfico Linha"
                id="imagem_grafico"
            />
        </div>
    )
}

export default GraficoLinha