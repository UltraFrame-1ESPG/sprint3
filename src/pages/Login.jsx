import React, {useState} from 'react'

const Login = () => {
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
        } else{
            setMensagem('Email ou senha incorretos!')
        }
    }

  return (
    <>
      <div className="container">
        <h1 className="logo">
            <span className="ultra">Ultra</span>Frame
        </h1>

        <div className="login-box">
            <h2>Login</h2>

            <label>Email</label>
            <input 
                type="email"
                placeholder="Insira o seu email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <label>Senha</label>
            <input
                type="password"
                placeholder="Insira a sua senha"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />

            <a href="#" className="btn-esqueci-senha">
                Esqueci minha senha
            </a>

            <div id="mensagem">{mensagem}</div>

            <button type="button" onClick={logar}>
                Entrar
            </button>

        </div>

      </div>
    </>
  )
}

export default Login
