import "./App.css";
import Header from "./Components/Header";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Home from "./Components/Home";
import Footer from "./Components/Footer";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Projects />} />
      </Routes>

      <Footer/>
    </>
  );
}

export default App;
