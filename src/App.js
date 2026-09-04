import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./screens/Home";
import MySlot from "./screens/MySlot";
import History from "./screens/History";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ padding: "10px", background: "#f0f0f0" }}>
          <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link to="/my-slot" style={{ marginRight: "15px" }}>My Slot</Link>
          <Link to="/history">History</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-slot" element={<MySlot />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;