const Card = ({imagen, titulo, descripcion, onAgregar}) => {
    return (
        <section className="card h-100 TextoCards">
            <img src={imagen} className="card-img-top" alt={titulo} />
            <div className="card-body d-flex flex-column">
                <h4 className="card-title">{titulo}</h4>
                <p className="card-text flex-grow-1">{descripcion}</p>
                <button
                type="button"
                className="btn btn-altura mt-auto align-self-center"
                onClick={() => onAgregar(titulo)}
                >Lo Quiero</button>
            </div>
        </section>
    )
}

export default Card 