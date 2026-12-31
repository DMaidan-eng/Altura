const CartWidget = ({cantidad = 0}) => {
    return (
        <button
        type="button"
        className="btn btn-altura d-flex align-items-center gap-2"
        aria-label={`Carrito de compras, ${cantidad} productos`}
        >
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>           
                <span className="badge text-bg-light">{cantidad}</span>
        </button>
    )
}

export default CartWidget