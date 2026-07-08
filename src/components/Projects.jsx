import { motion } from "framer-motion";
import "./Projects.css";

import ShopNova2 from "../assets/ShopNova-2.jpeg";
import ShopNova4 from "../assets/ShopNova-4.jpeg";
import ShopNova5 from "../assets/ShopNova-5.jpeg";
import ShopNova8 from "../assets/ShopNova-8.jpeg";
import ShopNova9 from "../assets/ShopNova-9.jpeg";
import ShopNova10 from "../assets/ShopNova-10.jpeg";
import ShopNova11 from "../assets/ShopNova-11.jpeg";


const products = [

  { img: ShopNova2, name: "Smart Watch Series 8", price: 129.99, rating: 4, reviews: 85 },
  { img: ShopNova4, name: "Sony Alpha Camera", price: 899.99, rating: 4.8, reviews: 110 },
  { img: ShopNova5, name: "Wireless Headphones", price: 129.99, rating: 4.8, reviews: 245 },
  { img: ShopNova8, name: "Sport Fashion Sneakers", price: 79.99, rating: 4.7, reviews: 184 },
  { img: ShopNova9, name: "Air Max Running Shoes", price: 119.99, rating: 4.9, reviews: 287 },
  { img: ShopNova10, name: "Premium Crossbody Bag", price: 79.99, rating: 4.8, reviews: 175 },
  { img: ShopNova11, name: "Luxury Crossbody Bag", price: 94.99, rating: 4.9, reviews: 231 },
];

function Projects() {
  return (
    <section id="shop" className="project">
      <h1>PROJECT LISTING (SHOP)</h1>

      <div className="project-toolbar">
        <p>Showing {products.length} products</p>
        <button className="sort-btn">Sort by: Newest</button>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <motion.div
            className="product-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
          >
            <div className="product-image">
              <img src={product.img} alt={product.name} />
              <span className="heart-icon">♡</span>
            </div>

            <h3>{product.name}</h3>

            <p className="price">
              ${product.price.toFixed(2)}
            </p>

            <p className="rating">
              {"★".repeat(product.rating)}
              {"☆".repeat(5 - product.rating)} ({product.reviews})
            </p>

            <button className="add-to-cart">
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;