import "./Contact.css";

import { MdOutlineMailOutline } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";
import { CiLocationOn } from "react-icons/ci";

function Contact() {

  return (

    <section id="contact" className="contact">

      <h1>Get In Touch</h1>

      <div className="contact-container">
        {/* Left Side */}

        <div className="contact-info">

          <p>

            We'd love to hear from you. Send us a message
            and we'll respond as soon as possible.

          </p>

          <div className="info-box">

            <MdOutlineMailOutline className="contact-icon" />

            <div>

              <h4>Email</h4>

              <p>support@shopwave.com</p>

            </div>

          </div>

          <div className="info-box">

            <FiPhoneCall className="contact-icon" />

            <div>

              <h4>Phone</h4>

              <p>+1 (555) 123-4567</p>

            </div>

          </div>

          <div className="info-box">

            <CiLocationOn className="contact-icon" />

            <div>

              <h4>Address</h4>

              <p>

                123 Commerce St.

                <br />

                New York, NY 10001, USA

              </p>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <form className="contact-form">

          <input

            type="text"

            placeholder="Your Name"

          />

          <input

            type="email"

            placeholder="Your Email"

          />

          <textarea

            placeholder="Your Message"

            rows="6"

          ></textarea>

          <button type="submit">

            Send Message

          </button>

        </form>

      </div>

    </section>

  );

}

export default Contact;