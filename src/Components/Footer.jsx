import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white py-5">
      <div className="container">
        <div className="d-flex justify-content-between">
          <div>
            <h3>Portfolio</h3>

            <div className="d-flex gap-3 mt-4">
              <a href="https://www.instagram.com"><FaFacebookF /></a>
              <a href="https://x.com/"><FaTwitter /></a>
              <a href="https://www.facebook.com/"><FaInstagram /></a>
            </div>
          </div>

          <div>
            <h6>IMPORTANT LINKS</h6>

            <a href="/">Home</a><br />
            <a href="/about">About</a><br />
            <a href="/project">Projects</a><br />
          </div>

       
          <div>
            <h6>Contact</h6>

            <p>Phone:- +91 7862002335</p>
            <p>E-Mail:- chavdashreepal@gmail.com</p>
            <p>Linkedin:- Shreepal chavda</p>
            <p>Contact Us</p>
          </div>
        </div>

        <hr />

        <div className="text-center">Thank uhh</div>
      </div>
    </footer>
  );
}

export default Footer;
