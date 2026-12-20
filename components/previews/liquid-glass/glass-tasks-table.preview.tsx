"use client";

import { TasksTable } from "../../liquid-glass/glass-tasks-table";

export function GlassTasksTablePreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <TasksTable />
    </div>
  );
}