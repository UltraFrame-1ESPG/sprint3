import React, {useEffect} from 'react'
import Logo from '../assets/Logo.png'
import LoginIcon from '../assets/login.png'
import Casa from '../assets/casa.png'
import Saida from '../assets/saida.png'
import GraficoLinhas from '../assets/GraficoLinhas.png'
import GraficoPizza from '../assets/GraficoPizza.png'

const Home = () => {

    useEffect(() => {
        const hero = document.querySelector(".hero")
        const slides = document.querySelectorAll(".slide")
        const body = document.body

        let slideAtual = 0

        const intervaloSlides = setInterval(() => {
            if (slides.length > 0) {
                slides[slideAtual].classList.remove("ativo")
                slideAtual = (slideAtual + 1) % slides.length
                slides[slideAtual].classList.add("ativo")
            }
        }, 2000)

        const tempoHero = setTimeout(() => {
            clearInterval(intervaloSlides)
            if (hero) {
                hero.classList.add("hero-sumir")
            }
            body.classList.add("mostrar-site")
            setTimeout(() => {
                if (hero) {
                    hero.remove()
                }
            }, 1000)
        }, 5000)
        return () => {
            clearInterval(intervaloSlides)
            clearTimeout(tempoHero)
        }
    }, [])

  return (
    <>
    {/* HERO */}
<section className="hero">

    {/* IMAGEM DE FUNDO */}
    <img
        className="hero-fundo"
        src={Logo}
        alt="UltraFrame"
    />

    {/* AVISO 1 */}
    <div className="slide ativo">
        <div className="texto">
            <h1>Bem-vindo, Administrador</h1>
            <p>Carregando seu painel...</p>
        </div>
    </div>

    {/* AVISO 2 */}
    <div className="slide">
        <div className="texto">
            <h1>Controle Total</h1>
            <p>Preparando dados em tempo real.</p>
        </div>
    </div>

</section>

    {/* TÍTULO */}
    <div id="topo">
        <h1>
            <span>Ultra</span>Frame
        </h1>

        <div id="login">
            <img src={LoginIcon} alt="Login" />
        </div>
    </div>

    <main>
        {/* CARDS GERAIS */}
        <section className="cards">

            <nav id="card_lateral">
                <div id="container_casa">
                    <img src={Casa} alt="Ícone Casa" id="icone_casa" />
                    
                </div>

                <a href="#" id="botao_saida">
                    <span className="linha_saida"></span>
                    <img src={Saida} alt="Deslogar" id="icone_saida" />
                </a>
            </nav>

            {/* CARDS ESQUERDA */}
            <section id="cards_esquerda">

                <div className="card card-esq" id="card_estudantes">
                    <h3>Total de acessos ao modo estudante</h3>
                    <h2>1.302.300</h2>
                    <h4>Esse mês</h4>
                </div>

                {/* CARD NORMAL */}
                <div className="card card-esq" id="card_normal">
                    <h3>Total de acessos ao modo normal</h3>
                    <h2>3.426.034</h2>
                    <h4>Esse mês</h4>
                </div>

                {/* GRAFICO LINHA */}
                <div className="card card-esq" id="grafico_linha">
                    <h3>Gráfico de crescimento do acesso ao longo do tempo</h3>
                    <img src={GraficoLinhas} width="90%" alt="Gráfico Linha" id="imagem_grafico" />
                </div>
            </section>

            {/* CARDS DIREITA */}
            <section id="cards_direita">
                {/* GRAFICO DE PIZZA */}
                <div className="card card-dir" id="grafico_pizza">
                    <h3>Precisão de detecção de texto</h3>
                    <img src={GraficoPizza} alt="Gráfico de Pizza" id="pizza_img" />
                </div>

                {/* CARD USUARIOS */}
                <div className="card card-dir" id="usuarios">
                    <h3>Total de usuários</h3>
                    <h2>300.000</h2>
                    <h4>Esse ano</h4>
                </div>
            </section>
        </section>
    </main>

    </>
  )
}

export default Home
