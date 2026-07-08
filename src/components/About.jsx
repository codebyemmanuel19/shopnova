import "./About.css";
import ShopNova7 from "../assets/ShopNova-7.jpeg";
import { FaCheckCircle } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-text">
        <h1>About ShopWave</h1>

        <p>
          ShopWave is your one-stop destination for quality
          products at affordable prices. We are committed
          to providing the best shopping experience with
          excellent customer service.
        </p>

        <div className="features">
          <p><FaCheckCircle /> Quality Products</p>
          <p><FaCheckCircle /> Best Prices</p>
          <p><FaCheckCircle /> Fast Delivery</p>
          <p><FaCheckCircle /> 24/7 Customer Support</p>
        </div>
      </div>

      <div className="about-image">
        <img src={ShopNova7} alt="About ShopWave" />
      </div>

    </section>
  );
}

export default About;