import "./Navbar.css";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { BsBag } from "react-icons/bs";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <header>
      <div className="logo">
        <BsBag />
        <h1>ShopWave</h1>
      </div>

      <nav>
        <Link to="home" smooth={true} duration={500}>
          Home
        </Link>

        <Link to="shop" smooth={true} duration={500}>
          Shop
        </Link>

        <Link to="about" smooth={true} duration={500}>
          About
        </Link>

        <Link to="contact" smooth={true} duration={500}>
          Contact
        </Link>
      </nav>

      <div className="nav-right">
        <input
          type="text"
          placeholder="Search for products..."
        />

        <button>
          <FaHeart />
        </button>

        <button>
          <FaShoppingCart />
        </button>
      </div>
    </header>
  );
}

export default Navbar;