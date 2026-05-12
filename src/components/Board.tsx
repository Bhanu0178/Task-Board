import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";
import Column from "./Column";
import Header from "./Header";
import TaskFormModal from "./TaskFormModal";

const Board: React.FC = () => {
  const { addTask } = useTasks();
  const [showForm, setShowForm] = useState(false);

  const handleNewTask = (title: string, description: string) => {
    addTask(title, description);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <Header onNewTaskClick={() => setShowForm(true)} />

      <TaskFormModal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleNewTask}
      />

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <Column title="ToDo" status="TODO" />
        <Column title="In_Progress" status="IN_PROGRESS" />
        <Column title="Done" status="DONE" />
      </main>
    </div>
  );
};

export default Board;
