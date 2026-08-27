import GraficoPizzaImg from '../assets/GraficoPizza.png'

const GraficoPizza = () => {
    return (
        <div className="card card-dir" id="grafico_pizza">
            <h3>Precisão de detecção de texto</h3>
            <img
                src={GraficoPizzaImg}
                alt="Gráfico de Pizza"
                id="pizza_img"
            />
        </div>
    )
}

export default GraficoPizza