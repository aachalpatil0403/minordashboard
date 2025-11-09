import React, { useState } from "react";

const Sidebar = ({ selectedCategory, setSelectedCategory, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setIsOpen(false); // close sidebar on mobile
  };

  return (
    <>
      {/* Hamburger Button (Mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white text-2xl px-3 py-1.5 rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300"
      >
        ☰
      </button>

      {/* Sidebar Panel */}
      <aside
        className={`bg-white shadow-xl rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300
          md:static md:w-64 md:translate-x-0
          fixed top-0 left-0 h-full w-56 z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <h3 className="text-center text-blue-900 font-semibold text-lg mb-3">
          📂 Mail Filters
        </h3>

        <nav className="flex flex-col gap-2">
          {[
            { label: "All Mails", key: "all" },
            { label: "Priority", key: "priority" },
            { label: "Promotions", key: "promotion" },
            { label: "Phishing", key: "phishing" },
            { label: "Spam", key: "spam" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleCategoryClick(item.key)}
              className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-transform duration-200
                ${
                  selectedCategory === item.key
                    ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white"
                    : "bg-blue-50 text-blue-900 hover:bg-blue-100 hover:scale-[1.02]"
                }`}
            >
              {item.label}
            </button>
          ))}

          <hr className="my-2 border-gray-300" />

          <button
            onClick={onLogout}
            className="bg-red-50 text-red-700 hover:bg-red-100 hover:scale-[1.03] font-semibold py-2 px-4 rounded-lg mt-2 transition-all duration-200"
          >
            🚪 Logout
          </button>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;