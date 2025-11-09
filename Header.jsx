import React from "react";
import { BarChart3, Home, Trash2, Mail } from "lucide-react";

export default function Header({ onAnalytics, onDeleteSpam }) {
  return (
    <header className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg rounded-b-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3">
        {/* --- Logo --- */}
        <div className="flex items-center gap-2">
          <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          <h1 className="font-semibold text-lg sm:text-xl tracking-wide">
            APEX Gmail Dashboard
          </h1>
        </div>

        {/* --- Navigation (Desktop) --- */}
        <nav className="hidden md:flex items-center gap-6">
          <button className="flex items-center gap-1 hover:text-yellow-300 transition text-sm font-medium">
            <Home size={16} /> Home
          </button>
          <button
            onClick={onAnalytics}
            className="flex items-center gap-1 hover:text-yellow-300 transition text-sm font-medium"
          >
            <BarChart3 size={16} /> Analytics
          </button>
          <button className="flex items-center gap-1 hover:text-yellow-300 transition text-sm font-medium">
            Spam
          </button>

          <button
            onClick={onDeleteSpam}
            className="bg-white text-blue-700 px-4 py-1.5 rounded-full font-semibold text-sm hover:bg-yellow-300 hover:text-blue-900 shadow transition"
          >
            🗑 Delete All Spam
          </button>
        </nav>

        {/* --- Mobile Buttons --- */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onAnalytics}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
            title="Analytics"
          >
            <BarChart3 size={20} />
          </button>

          <button
            onClick={onDeleteSpam}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
            title="Delete Spam"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}