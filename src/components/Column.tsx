import React from "react";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import type { TaskStatus } from "../types/task";

interface Props {
  title: string;
  status: TaskStatus;
}

const Column: React.FC<Props> = ({ title, status }) => {
  const { tasks } = useTasks();
  const columnTasks = tasks.filter((t) => t.status === status);

  return (
    <div className="flex flex-col w-full min-w-[300px] bg-slate-50 rounded-sm p-4 h-full min-h-[500px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm">
          {title}
        </h3>
        <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-sm text-xs font-bold">
          {columnTasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {columnTasks.length > 0 ? (
          columnTasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <div className="border-2 border-dashed border-slate-200 rounded-sm p-8 text-center text-slate-400 text-sm">
            No tasks in this column
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
