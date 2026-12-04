import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Login from "./Components/Login";
import Products from "./Components/Products";
import OrderDetails from "./Components/OrderDetails";
import OrderStatus from "./Components/OrderStatus";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />}></Route>

          <Route
            path="/home"
            element={
              <>
                <Navbar />
                <Home />
              </>
            }
          ></Route>
          <Route
            path="/about"
            element={
              <>
                <Navbar />
                <About />
              </>
            }
          ></Route>
          <Route
            path="/products"
            element={
              <>
                <Navbar />
                <Products />
              </>
            }
          ></Route>
          <Route
            path="/order-details"
            element={
              <>
                <Navbar />
                <OrderDetails />
              </>
            }
          />
          <Route
            path="/order-status"
            element={
              <>
                <Navbar />
                <OrderStatus />
              </>
            }
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
