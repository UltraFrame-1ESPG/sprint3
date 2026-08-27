import React, { useEffect, useState } from 'react'
import Logo from '../assets/Logo.png'
import Header from '../components/Header'
import Navegacao from '../components/Navegacao'
import GraficoLinha from '../components/GraficoLinha'
import GraficoPizza from '../components/GraficoPizza'
import Card from '../components/Card'

const Home = ({ onLogout }) => {
    const [mostrarHero, setMostrarHero] = useState(true)

    useEffect(() => {
        const slides = document.querySelectorAll(".slide")

        let slideAtual = 0

        const intervaloSlides = setInterval(() => {
            if (slides.length > 0) {
                slides[slideAtual].classList.remove("ativo")
                slideAtual = (slideAtual + 1) % slides.length
                slides[slideAtual].classList.add("ativo")
            }
        }, 2000)

        const tempoSumir = setTimeout(() => {
            const hero = document.querySelector(".hero")

            if (hero) {
                hero.classList.add("hero-sumir")
            }

            setTimeout(() => {
                setMostrarHero(false)
            }, 1000)

            clearInterval(intervaloSlides)
    }, 5000)

        return () => {
            clearInterval(intervaloSlides)
            clearTimeout(tempoSumir)
        }
    }, [])

  return (
    <>
    {/* HERO */}
    {mostrarHero && (
        <section className="hero">
            <img
                className="hero-fundo"
                src={Logo}
                alt="UltraFrame"
            />
            <div className="slide ativo">
                <div className="texto">
                    <h1>Bem-vindo, Administrador</h1>
                    <p>Carregando seu painel...</p>
                </div>
            </div>
            <div className="slide">
                <div className="texto">
                    <h1>Controle Total</h1>
                    <p>Preparando dados em tempo real.</p>
                </div>
            </div>

        </section>
    )}

    <Header/>

    <main>
        {/* CARDS GERAIS */}
        <section className="cards">

            <Navegacao onLogout = {onLogout}/>

            {/* CARDS ESQUERDA */}
            <section id="cards_esquerda">

                <Card
                    id="card_estudantes"
                    classe="card-esq"
                    titulo="Total de acessos ao modo estudante"
                    valor="1.302.300"
                    periodo="Esse mês"
                />

                <Card
                    id="card_normal"
                    classe="card-esq"
                    titulo="Total de acessos ao modo normal"
                    valor="3.426.034"
                    periodo="Esse mês"
                />

                <GraficoLinha/>

            </section>

            {/* CARDS DIREITA */}
            <section id="cards_direita">

                <GraficoPizza/>

                {/* CARD USUARIOS */}
                <Card
                    id="usuarios"
                    classe="card-dir"
                    titulo="Total de usuários"
                    valor="300.000"
                    periodo="Esse ano"
                />

            </section>
        </section>
    </main>

    </>
  )
}

export default Home
