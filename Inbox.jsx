// ...existing code...
import React from "react";

export default function Inbox({ emails = [], onOpen }) {
  return (
    <main className="bg-white rounded-2xl shadow p-4 overflow-y-auto max-h-[80vh]">
      <h2 className="text-center text-lg font-semibold mb-3 text-blue-700">EmailList</h2>

      {emails.length === 0 ? (
        <div className="text-center text-sm text-gray-500 py-6">No messages</div>
      ) : (
        emails.map((e) => (
          <div
            key={e.id}
            onClick={() => onOpen && onOpen(e)}
            className="border-b hover:bg-blue-50 p-3 rounded-lg flex justify-between cursor-pointer transition"
          >
            <div>
              <p className="font-medium">{e.subject}</p>
              <p className="text-sm text-gray-500">{e.from}</p>
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded ${
                e.category === "priority"
                  ? "bg-red-100 text-red-700"
                  : e.category === "spam"
                  ? "bg-pink-100 text-pink-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {e.category}
            </span>
          </div>
        ))
      )}
    </main>
  );
}