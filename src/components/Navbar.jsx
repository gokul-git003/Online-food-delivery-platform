
import { NavLink } from "react-router-dom";

function Navbar({ cartCount }) {

    return (
        <nav className="navbar">

            <h2 className="logo">Foodie</h2>

            <div className="nav-links">

                <NavLink to="/">Home</NavLink>

                <NavLink to="/menu">Menu</NavLink>

                <NavLink to="/cart">
                    Cart ({cartCount})
                </NavLink>

                <NavLink to="/about">About</NavLink>

                <NavLink to="/contact">Contact</NavLink>

            </div>

        </nav>
    );
}

export default Navbar;
