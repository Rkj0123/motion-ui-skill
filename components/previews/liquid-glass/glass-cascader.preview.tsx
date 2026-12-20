"use client";

import { GlassCascader as Cascader, type CascaderOption } from "../../liquid-glass/glass-cascader";
import { useState } from "react";

const OPTIONS: CascaderOption[] = [
  {
    value: "engineering",
    label: "Engineering",
    children: [
      {
        value: "frontend",
        label: "Frontend Systems",
        children: [
          { value: "react", label: "React & Next.js" },
          { value: "animation", label: "Motion & WebGL" },
        ],
      },
      {
        value: "infrastructure",
        label: "Infrastructure",
        children: [
          { value: "kubernetes", label: "Kubernetes" },
          { value: "terraform", label: "Terraform & IaC" },
        ],
      },
    ],
  },
  {
    value: "design",
    label: "Design",
    children: [
      { value: "tokens", label: "Design Tokens & WCAG" },
      { value: "prototyping", label: "Interactive Prototyping" },
    ],
  },
];

export function GlassCascaderPreview() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <div className="p-2 sm:p-6 min-w-0 max-w-full w-full">
      <Cascader className="min-w-0 max-w-full"
        options={OPTIONS}
        value={value}
        onChange={(path, opt) => {
          setValue(path);
          console.log("Picked:", opt.label, "Path:", path);
        }}
      />
    </div>
  );
}