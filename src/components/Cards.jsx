const Cards = () => {
    return(
        <div className="contariner my-5">
            <div className="row">
                <div className= "col-6">
                <card>
                    <img src={"images/1. Stiletto Vera.png"} titulo={"Stiletto Vera"} descripcion={"Stiletto Vera"} />
                    <p>Un clásico renovado que estiliza al instante. El Stiletto Vera combina elegancia atemporal con una horma pensada para acompañar tu pisada con seguridad. Ideal para elevar un look de oficina o brillar en una salida de noche.</p>
                </card>
                </div>
                <div className="col-6">
                    <card>
                        <img src={"images/2. Mue Noa.png"} titulo={"Mue Noa"} descripcion={"Mue Noa"} />
                        <p>Comodidad sin esfuerzo y estilo en un solo paso. La Mule Noa es ese básico versátil que te salva cualquier outfit: fácil de poner, liviana y súper canchera. Perfecta para sumar un toque moderno a tus días más movidos.</p>
                    </card>
                <div className="col-6">
                <card>
                    <img src={"images/3. Sandalia Celeste.png"} titulo= {"Sandalia Celeste"} descripcion={"Sandalia Celeste"} />
                    <p>Fresca, delicada y pensada para destacar. La Sandalia Celeste abraza el pie con suavidad y le da un aire ligero y femenino a tu look. Es la compañera ideal para los días de calor, desde un paseo por la tarde hasta un evento al aire libre.</p>
                </card>
                </div>
                </div>
                <div className="col-6">
                    <card>
                        <img src={"images/4. Bailarina Ines.png"} titulo={"Bailarina Inés"} />
                        <p>Suavidad y encanto en cada paso. La Bailarina Inés reinterpreta un modelo icónico con un calce cómodo y flexible que se adapta a tu ritmo. Una opción dulce y sofisticada para estar impecable todo el día sin resignar confort.</p>
                    </card>
                </div>
            </div>
        </div>
    )
}

export default Cards