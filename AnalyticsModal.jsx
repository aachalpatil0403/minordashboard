import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function AnalyticsModal({ onClose }) {
  const barRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = barRef.current;
    const years = ["2021", "2022", "2023", "2024", "2025"];
    const yearlyData = {
      priority: [40, 45, 50, 60, 70],
      promotion: [20, 30, 35, 40, 50],
      phishing: [10, 12, 15, 18, 20],
      spam: [25, 30, 28, 35, 40],
    };

    if (chartInstance.current) chartInstance.current.destroy();
    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: years,
        datasets: [
          { label: "Priority", data: yearlyData.priority, backgroundColor: "#007bff" },
          { label: "Promotions", data: yearlyData.promotion, backgroundColor: "#00c6ff" },
          { label: "Phishing", data: yearlyData.phishing, backgroundColor: "#ff9800" },
          { label: "Spam", data: yearlyData.spam, backgroundColor: "#ff3b3b" },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "bottom" } },
        scales: { y: { beginAtZero: true } },
      },
    });
  }, []);

  return (
    <div className="modal active" onClick={(e) => e.target.classList.contains("modal") && onClose()}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h3>📈 Email Trends (2021–2025)</h3>
        <canvas ref={barRef} style={{ width: "100%", height: "300px" }}></canvas>
        <div className="stats">
          <p>📊 <b>Category Growth Overview (2021–2025)</b></p>
          <p>Priority mails show a consistent increase, reflecting better task focus.</p>
          <p>Promotions and Spam both grew, demanding stronger filtering.</p>
          <p>Phishing remains a security concern with gradual rise.</p>
        </div>
      </div>
    </div>
  );
}