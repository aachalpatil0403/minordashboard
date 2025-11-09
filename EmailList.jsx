
// ...existing code.
import React from "react";

const Inbox = ({ emails, onOpenEmail }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 min-h-[400px]">
      <h2 className="text-xl font-semibold text-blue-900 mb-4">
        📥 Inbox ({emails.length})
      </h2>

      {emails.length === 0 ? (
        <p className="text-gray-500 text-center">No emails found.</p>
      ) : (
        <ul className="space-y-3">
          {emails.map((mail) => (
            <li
              key={mail.id}
              onClick={() => onOpenEmail(mail)} // <-- click to open
              className="border border-gray-200 p-3 rounded-lg hover:shadow-md hover:bg-blue-50 cursor-pointer transition"
            >
              <p className="font-semibold text-blue-800">{mail.subject}</p>
              <p className="text-sm text-gray-600">{mail.from}</p>
              <p className="text-gray-700 text-sm mt-1 line-clamp-2">
                {mail.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Inbox;