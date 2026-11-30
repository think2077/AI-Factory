"use client";

import Link from "next/link";
import type { Tool } from "@/lib/types";

/**
 * 卡片只留「图标 + 名称 + 一句描述」。
 * 价格、中文支持、国内可用性、编辑精选这些判断项统一收在详情页，
 * 列表页负责让人快速扫过，详情页负责给依据。
 */
export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link href={`/tools/${tool.slug}`} className="tool-card">
      <span className="tool-logo" aria-hidden="true">
        {tool.logo_url ? (
          <img src={tool.logo_url} alt="" loading="lazy" decoding="async" />
        ) : (
          tool.name.slice(0, 2)
        )}
      </span>
      <span className="tool-copy">
        <strong className="tool-name">{tool.name}</strong>
        <span className="tool-tagline">{tool.tagline}</span>
      </span>
    </Link>
  );
}
