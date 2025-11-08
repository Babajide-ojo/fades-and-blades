import "./navbar.css";
import headerLogo from "./../../assets/fades-logo.png"

const Navbar = () => {
    return(
        <div className="navbar">
           <div className="navbar-logo">
            <img src={headerLogo} alt="logo" />
            <p>Fades & Blades</p>
           </div>
           <div className="navbar-links">
              <a href="#">Home</a>
              <a href="#">About Us</a>
              <a href="#"> Our Services</a>
              <a href="#">Testimonials</a>
              <a href="#">Gallery</a>
           </div>
           <div className="navbar-cart">
                <a href="#">Cart</a>
                <a href="#">Orders</a>
                <a href="#">Account</a> 
           </div>
        </div>
    )
}

export default Navbar;  