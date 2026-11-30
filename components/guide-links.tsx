"use client";

import { ArrowRight } from "lucide-react";
import { searchTools } from "@/lib/ui-events";

const guides = [
  { index: "01", label: "适合中文写作的 AI 工具", query: "写作" },
  { index: "02", label: "快速制作演示文稿", query: "PPT" },
  { index: "03", label: "零基础开始 AI 视频创作", query: "视频" },
];

export function GuideLinks() {
  return (
    <div className="guide-links">
      {guides.map((guide) => (
        <button key={guide.index} type="button" onClick={() => searchTools(guide.query)}>
          <span aria-hidden="true">{guide.index}</span>
          <strong style={{ fontWeight: 600 }}>{guide.label}</strong>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
