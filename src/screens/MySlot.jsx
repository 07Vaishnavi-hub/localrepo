import React from "react";

const mySlot = {
  centerName: "Karnal Mandi Center 3",
  date: "2026-09-05",
  time: "10:30 AM",
  queuePosition: 4,
  totalAhead: 3,
  estimatedWait: "20 mins",
};

function MySlot() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Slot</h1>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <h3>{mySlot.centerName}</h3>
        <p>Date: {mySlot.date}</p>
        <p>Time: {mySlot.time}</p>

        <hr />

        <h3>Queue Status</h3>
        <p>Your position: #{mySlot.queuePosition}</p>
        <p>Farmers ahead of you: {mySlot.totalAhead}</p>
        <p>Estimated wait: {mySlot.estimatedWait}</p>
      </div>
    </div>
  );
}

export default MySlot;