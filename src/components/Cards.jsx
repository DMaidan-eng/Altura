import Card from "./Card"

const Cards = ({onAgregar}) => {
    return(
        <div className="container my-5 cards-section">
            <div className="row g-4 justify-content-center">
                <div className="col-12 col-md-6">
                    <Card
                    imagen={"images/Stiletto-Vera.jpeg"} 
                    titulo={"Stiletto Vera"} 
                    descripcion={"Un clásico renovado que estiliza al instante. El Stiletto Vera combina elegancia atemporal con una horma pensada para acompañar tu pisada con seguridad. Ideal para elevar un look de oficina o brillar en una salida de noche."}
                    onAgregar={onAgregar}
                    />
                </div>
                <div className="col-12 col-md-6">
                    <Card
                        imagen={"images/Mue-Noe.jpeg"} 
                        titulo={"Mue Noa"} 
                        descripcion={"Comodidad sin esfuerzo y estilo en un solo paso. La Mule Noa es ese básico versátil que te salva cualquier outfit: fácil de poner, liviana y súper canchera. Perfecta para sumar un toque moderno a tus días más movidos."}
                        onAgregar={onAgregar}
                    />
                </div>
                <div className="col-12 col-md-6">
                    <Card
                        imagen={"images/Sandalia-Celeste.jpeg"} 
                        titulo= {"Sandalia Celeste"} 
                        descripcion={"Fresca, delicada y pensada para destacar. La Sandalia Celeste abraza el pie con suavidad y le da un aire ligero y femenino a tu look. Es la compañera ideal para los días de calor, desde un paseo por la tarde hasta un evento al aire libre."}
                        onAgregar={onAgregar}
                    />
                </div>
                <div className="col-12 col-md-6">
                    <Card
                        imagen={"images/Botin-Mara.jpeg"} 
                        titulo={"Bota Mara"} 
                        descripcion={"El equilibrio perfecto entre elegancia atemporal y comodidad diaria. Confeccionado en cuero liso negro de acabado satinado, el botín Mara presenta una silueta minimalista y sofisticada que se adapta con facilidad a cualquier look, desde la oficina hasta una salida nocturna."}
                        onAgregar={onAgregar}
                    />
                </div>
            </div>
        </div>
    )
}

export default Cards