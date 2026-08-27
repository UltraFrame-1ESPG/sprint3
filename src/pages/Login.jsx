import { useState, useEffect } from 'react'

const Login = ({onLogin}) => {
    useEffect(() => {
        document.body.classList.remove('mostrar-site')
    }, [])
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')

    const logar = () => {
        if (email.trim() === '' || senha.trim() === '') {
            setMensagem('Preencha todos os campos!')
            return
        }
        if (email === 'admin@gmail.com' && senha === '123') {
            setMensagem('Acesso liberado!')

            setTimeout(() => {
                onLogin()
            }, 2000)
        } else {
            setMensagem('Email ou senha incorretos!')
        }
    }

    return (
        <div className="container">
            {/* LOGO */}
            <h1 className="logo">
                <span className="ultra">Ultra</span>Frame
            </h1>

            {/* CAIXA DE LOGIN */}
            <div className="login-box">

                {/* MENSAGEM */}
                <div id="mensagem" className={mensagem ? 'mensagem-visivel' : ''} >
                    {mensagem}
                </div>

                {/* TÍTULO */}
                <h2 className={mensagem ? 'login-titulo-escondido' : ''}>
                    Login
                </h2>

                {/* EMAIL */}
                <label>Email</label>

                <input
                    type="email"
                    placeholder="Insira o seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* SENHA */}
                <label>Senha</label>

                <input
                    type="password"
                    placeholder="Insira a sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                {/* ESQUECI A SENHA */}
                <a href="#" className="btn-esqueci-senha">
                    Esqueci minha senha
                </a>

                {/* BOTÃO */}
                <button type="button" onClick={logar}>
                    Entrar
                </button>

            </div>
        </div>
    )
}

export default Login