import Casa from '../assets/casa.png'
import Saida from '../assets/saida.png'

const Navegacao = () => {
    return (
        <nav id="card_lateral">
            <div id="container_casa">
                <img src={Casa} alt="Ícone Casa" id="icone_casa" />
            </div>
            <a href="#" id="botao_saida">
                <span className="linha_saida"></span>
                <img src={Saida} alt="Deslogar" id="icone_saida" />
            </a>
        </nav>
    )
}

export default Navegacao