import Logo from "./Logo"
import NavBar from "./NavBar"

const Header = ({ cantidad }) => {
    return (
        <header className="container my-3">
            <div className="row align-items-center">
                <div className="col-4 text-center">
                    <Logo />
                </div>
                <div className="col-8">
                    <NavBar cantidad={cantidad} />
                </div>
            </div>
        </header>
    )
}


export default Header