import LoginIcon from '../assets/login.png'

const Header = () => {
    return (
        <div id="topo">
            <h1>
                <span>Ultra</span>Frame
            </h1>
            <div id="login">
                <img src={LoginIcon} alt="Login" />
            </div>
        </div>
    )
}
export default Header