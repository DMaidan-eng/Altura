const CartWitged = ({cantidad = 0}) => {
return(
    <button
        type="button" 
        className ="btn btn-altura d-flex align-items-center gap-2" 
        aria-label={'Carrito de compras",${cantidad} prodcutos'}
        >
            <svg width="20" 
            height="20" 
            viewBox="0 0 24 24"
            fill="none"
            stroke="currenColor"
            strokeWidth="2"
            aria-hidden="true"
            > 
            </svg>
            <span className="badge text-bg-lihgt">{cantidad}</span>
    </button>
)
}

export default CartWitged