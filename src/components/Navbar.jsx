import "./Navbar.css";
import { FaHeart, FaShoppingCart, FaSearch } from "react-icons/fa";
import { BsBag } from "react-icons/bs";

function Navbar(){
    return(
        <header>

            <div className="logo">
                <BsBag />
                <h1>ShopWave</h1>
            </div>

            <nav>
                <a href="#">Home</a>
                <a href="#">Shop</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
            </nav>

            <div className="nav-right">
                <input
                type="text"
                placeholder="Search for products..."/>

                <button><FaHeart /></button>
                <button><FaShoppingCart /></button>
            </div>
        </header>
    )
}
export default Navbar