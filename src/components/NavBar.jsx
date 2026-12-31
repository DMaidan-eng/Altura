import CartWidget from "./CartWidget"

const NavBar = ({ cantidad }) => {
    return (
        <nav className="navbar-altura d-flex align-items-center justify-content-between flex-wrap gap-2">
            <ul className="nav">
                <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="#">Tacones (Heels)</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Sandalias (Sandals)</a>
                </li>
                <li className="nav-item">
                    <a className="nav-link" href="#">Botas y Botines (Boots & Booties)</a>
                </li>
            </ul>
            <CartWidget cantidad={cantidad} />
        </nav>
    )
}

export default NavBar