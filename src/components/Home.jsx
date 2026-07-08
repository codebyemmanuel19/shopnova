import "./Home.css";
import { TbTruckDelivery, TbRefresh } from "react-icons/tb";
import { BsBriefcase } from "react-icons/bs";
import { FiHeadphones } from "react-icons/fi";

function Home() {

  return (

    <section id="home" className="home">
      <div className="hero">
        <div className="hero-text">

          <span className="badge">NEW COLLECTION</span>

          <h1>
            Discover Amazing <br />
            Products
          </h1>

          <p>
            Find the best products at the best prices.
            Quality, style and comfort — all in one place.
          </p>

          <div className="hero-buttons">
            <button className="shop-btn">Shop Now</button>
            <button className="category-btn">
              Explore Categories
            </button>
          </div>

        </div>
      </div>

      <div className="features">
        <div className="feature">
          <TbTruckDelivery className="feature-icon" />

          <div>
            <h4>Free Shipping</h4>
            <p>On orders over $50</p>
          </div>

        </div>

        <div className="feature">
          <BsBriefcase className="feature-icon" />

          <div>
            <h4>Secure Payment</h4>
            <p>100% secure payment</p>
          </div>

        </div>

        <div className="feature">
          <TbRefresh className="feature-icon" />

          <div>
            <h4>Easy Returns</h4>
            <p>30 days return policy</p>
          </div>

        </div>

        <div className="feature">
          <FiHeadphones className="feature-icon" />

          <div>
            <h4>24/7 Support</h4>
            <p>Dedicated support</p>
          </div>

        </div>
      </div>
    </section>

  );

}

export default Home;