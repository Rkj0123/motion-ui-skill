"use client";

import React from "react";
import { TaskList as TaskList } from "@/components/liquid-glass/glass-task-list";

export function GlassTaskListPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <TaskList />
      </div>
    </div>
  );
}
