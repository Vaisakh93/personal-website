import React from "react";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";
import RouterConfig from "./router";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-4">
        <Navbar />
        <RouterConfig />
      </div>
    </BrowserRouter>
  );
}

export default App;
