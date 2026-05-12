import React from "react";

interface HeaderProps {
  onNewTaskClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNewTaskClick }) => {
  return (
    <header className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Flow Board</h1>
        <p className="text-slate-500">Manage your project velocity</p>
      </div>
      <button
        onClick={onNewTaskClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-sm font-medium transition-all shadow-lg shadow-blue-200"
      >
        + New Task
      </button>
    </header>
  );
};

export default Header;
