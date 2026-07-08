import { motion } from "framer-motion";
import "./Projects.css";

import ShopNova1 from "../assets/ShopNova-1.jpeg";
import ShopNova2 from "../assets/ShopNova-2.jpeg";
import ShopNova3 from "../assets/ShopNova-3.jpeg";
import ShopNova4 from "../assets/ShopNova-4.jpeg";
import ShopNova5 from "../assets/ShopNova-5.jpeg";
import ShopNova6 from "../assets/ShopNova-6.jpeg";
import ShopNova7 from "../assets/ShopNova-7.jpeg";

const products = [
  { img: ShopNova1, name: "Wireless Headphones", price: 59.99, rating: 4, reviews: 120 },
  { img: ShopNova2, name: "Smart Watch Series 8", price: 129.99, rating: 4, reviews: 85 },
  { img: ShopNova3, name: "DSLR Camera", price: 499.99, rating: 5, reviews: 60 },
  { img: ShopNova4, name: "Men's Sneakers", price: 69.99, rating: 4, reviews: 110 },
  { img: ShopNova5, name: "Leather Backpack", price: 89.99, rating: 4, reviews: 75 },
  { img: ShopNova6, name: "Perfume Set", price: 34.99, rating: 4, reviews: 40 },
];

function Projects() {
  return (
    <section className="project">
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