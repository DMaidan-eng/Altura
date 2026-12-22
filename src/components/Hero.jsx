const Hero = () => {
    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1 className="TextoAltura" fw-bold> La altura de un diseño bien hecho.</h1>
                    <h2 className="TextoAltura">Descubrí calzado diseñado para sumarte centímetros y presencia, sin resignar la comodidad en todo el día.</h2>
                    <p>
                        <button className="btn fw-bold rounded-5" style={{color:"brown", backgroundColor:"orange"}}>Accede al nuevo catalogo</button>
                    </p>
                </div>
                <div className="col">
                    <img src="images/Altura-temporada-verano.jpeg" alt="Temporada-verano" className="img-fluid"/>
                </div>
            </div>
        </div>
    )
}

export default Hero