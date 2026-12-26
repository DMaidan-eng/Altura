const Card = ({imagen, titulo, descripcion}) => {

    return (
        <section className="card my-5">
            <img src={imagen} className="img-fluid" alt={titulo} />
            <div className="card-body">
                <h4 className="card-title">{titulo}</h4>
                <p className="card-text">{descripcion}</p>
            </div>
        </section>
    )
}

export default Card 