import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className=" color px-5 py-3  d-flex justify-content-between align-items-center">
        <h3 className="text-white">My Portfolio.</h3>
        <ul className="text-white text-decoration-none  d-flex justify-content-between align-items-center gap-5 list-unstyled ">
          <Link className="text-decoration-none" to="/">
            <li className="text-white ">Home</li>
          </Link>

          <Link className="text-decoration-none" to="/about">
            <li className="text-white text-decoration-none  ">About</li>
          </Link>

          <Link className="text-decoration-none" to="/Project">
            <li className="text-white ">Projects</li>
          </Link>
        </ul>
        <a href="https://wa.me/7862002335">
          <button className="px-3 py-1 border-0 rounded 2 bg-primary">
          Let's talk
        </button></a>
      </div>
    </>
  );
}

export default Header;
