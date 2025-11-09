import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function RightPanel({ emails }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const counts = {
    priority: emails.filter((e) => e.category === "priority").length,
    promotion: emails.filter((e) => e.category === "promotion").length,
    phishing: emails.filter((e) => e.category === "phishing").length,
    spam: emails.filter((e) => e.category === "spam").length,
  };

  useEffect(() => {
    if (chartInstance.current) chartInstance.current.destroy();

    chartInstance.current = new Chart(chartRef.current, {
      type: "doughnut",
      data: {
        labels: ["Priority", "Promotions", "Phishing", "Spam"],
        datasets: [
          {
            data: [
              counts.priority,
              counts.promotion,
              counts.phishing,
              counts.spam,
            ],
            backgroundColor: ["#3b82f6", "#06b6d4", "#f59e0b", "#ef4444"],
            borderWidth: 2,
            borderColor: "#fff",
            hoverOffset: 10,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: "#1e3a8a", font: { size: 12 } },
          },
        },
      },
    });
  }, [emails]);

  return (
    <aside className="bg-white rounded-2xl shadow-lg p-5 flex flex-col justify-between h-fit md:h-auto">
      <h3 className="text-center text-lg font-semibold text-blue-700 mb-3">
        📊 Email Category Overview
      </h3>
      <div className="flex justify-center mb-4">
        <canvas ref={chartRef} className="max-w-[220px]" />
      </div>
      <div className="bg-blue-50 p-3 rounded-xl text-sm text-gray-700 space-y-1 shadow-inner">
        <p>📩 <b>Total:</b> {emails.length}</p>
        <p>🔥 <b>Priority:</b> {counts.priority}</p>
        <p>💸 <b>Promotions:</b> {counts.promotion}</p>
        <p>⚠ <b>Phishing:</b> {counts.phishing}</p>
        <p>🚫 <b>Spam:</b> {counts.spam}</p>
      </div>
    </aside>
  );
}