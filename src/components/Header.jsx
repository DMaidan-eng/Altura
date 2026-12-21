import Logo from "./Logo"
import NavBar from "./NavBar"

const Header = () => {
    return (
        <div className="container my-10">
            <div className="row">
                <div className="col-4">
                    <NavBar />
                </div>
                <div className="col-4 alain-content-center">
                    <Logo/> 
                </div>
                <div className="col-4">

                </div>
            </div>
        </div>
    )
} 

export default Header