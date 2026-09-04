import React from "react";

const priceData = [
  { crop: "Wheat", msp: 2275, privateMarket: 2150 },
  { crop: "Rice", msp: 2183, privateMarket: 2300 },
  { crop: "Maize", msp: 2225, privateMarket: 2100 },
];

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, Farmer</h1>
      <h2>Today's Prices</h2>

      {priceData.map((item) => (
        <div
          key={item.crop}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.crop}</h3>
          <p>MSP: ₹{item.msp}</p>
          <p>Private Market: ₹{item.privateMarket}</p>
          {item.msp > item.privateMarket ? (
            <p style={{ color: "green" }}>MSP is better today ✅</p>
          ) : (
            <p style={{ color: "red" }}>Private market is better today</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;