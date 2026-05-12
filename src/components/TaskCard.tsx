import React from "react";
import { useTasks } from "../context/TaskContext";
import type { Task, TaskStatus } from "../types/task";

interface Props {
  task: Task;
}

const TaskCard: React.FC<Props> = ({ task }) => {
  const { deleteTask, moveTask } = useTasks();

  const statuses: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];

  return (
    <div className="bg-white p-4 rounded-sm shadow-sm border border-slate-200 hover:border-blue-400 transition-colors group">
      <h4 className="font-bold text-slate-800 mb-1">{task.title}</h4>
      <p className="text-sm text-slate-600 mb-4 line-clamp-3">
        {task.description}
      </p>

      <div className="flex flex-wrap gap-2 items-center justify-between mt-auto">
        <select
          className="text-xs bg-slate-100 border-none rounded-sm px-2 py-1 focus:ring-2 focus:ring-blue-500"
          value={task.status}
          onChange={(e) => moveTask(task.id, e.target.value as TaskStatus)}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </select>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-xs text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
