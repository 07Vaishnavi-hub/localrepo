import React from "react";

const transactions = [
  {
    id: 1,
    date: "2026-08-20",
    center: "Karnal Mandi Center 1",
    crop: "Wheat",
    weight: "450 kg",
    quality: "Grade A",
    amount: 10237,
  },
  {
    id: 2,
    date: "2026-08-05",
    center: "Karnal Mandi Center 2",
    crop: "Rice",
    weight: "300 kg",
    quality: "Grade B",
    amount: 6549,
  },
];

function History() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>History</h1>

      {transactions.map((t) => (
        <div
          key={t.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px",
          }}
        >
          <p><strong>Date:</strong> {t.date}</p>
          <p><strong>Center:</strong> {t.center}</p>
          <p><strong>Crop:</strong> {t.crop}</p>
          <p><strong>Weight:</strong> {t.weight}</p>
          <p><strong>Quality:</strong> {t.quality}</p>
          <p><strong>Amount Paid:</strong> ₹{t.amount}</p>
        </div>
      ))}
    </div>
  );
}

export default History;