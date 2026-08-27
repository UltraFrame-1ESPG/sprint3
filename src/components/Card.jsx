const Card = ({ titulo, valor, periodo, id, classe = '' }) => {
    return (
        <div className={`card ${classe}`} id={id}>
            <h3>{titulo}</h3>
            <h2>{valor}</h2>
            <h4>{periodo}</h4>
        </div>
    )
}

export default Card