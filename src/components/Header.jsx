import Logo from "./Logo"
import NavBar from "./NavBar"
import CardWhidget from "./CartWidget"

const Header = ({cantidad}) => {
    return (
        <header className="container my-3">
            <div className="row aling-items-center">
                <div className="col-4">
                    <NavBar />
                </div>
                <div className="col-4 text-center">
                    <Logo/> 
                </div>
                <div className="col-4 d-flex justify-content-end">
                    <CardWhidget cantidad={cantidad}/>
                </div>
            </div>
        </header>
    )
} 

export default Header