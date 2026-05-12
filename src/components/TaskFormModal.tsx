import React from "react";

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, description: string) => void;
}

const TaskFormModal: React.FC<TaskFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = React.useState("");
  const [desc, setDesc] = React.useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title, desc);
    setTitle("");
    setDesc("");
    onClose();
  };

  const handleClose = () => {
    setTitle("");
    setDesc("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-sm w-full max-w-md shadow-2xl"
      >
        <h2 className="text-xl font-bold mb-4">Create New Task</h2>
        <input
          autoFocus
          className="w-full border p-2 rounded-sm mb-3 outline-blue-500"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border p-2 rounded-sm mb-4 outline-blue-500"
          placeholder="Description (optional)"
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-slate-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-sm"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskFormModal;
