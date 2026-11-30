"use client";

import { ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category, Tool } from "@/lib/types";
import { ToolCard } from "./tool-card";

const pricingLabel = { free: "免费", freemium: "免费试用", paid: "付费" } as const;

const suggestions = ["视频", "写作", "编程", "国内可用"];

/** 快速筛选页签：解决「我要免费的 / 要能在国内用的」这类最常问的诉求 */
const scopes = [
  { id: "all", label: "全部" },
  { id: "free", label: "有免费额度" },
  { id: "china", label: "国内直连" },
  { id: "zh", label: "中文友好" },
  { id: "featured", label: "编辑精选" },
] as const;

type Scope = (typeof scopes)[number]["id"];

function matchScope(tool: Tool, scope: Scope) {
  if (scope === "free") return tool.pricing !== "paid";
  if (scope === "china") return tool.available_in_china;
  if (scope === "zh") return tool.supports_chinese;
  if (scope === "featured") return tool.featured;
  return true;
}

/** Everything a query is allowed to match against, per tool. */
function toHaystack(tool: Tool) {
  return [
    tool.name,
    tool.tagline,
    tool.description,
    tool.category_name,
    pricingLabel[tool.pricing],
    tool.available_in_china ? "国内可用" : "",
    tool.supports_chinese ? "支持中文" : "",
  ]
    .join(" ")
    .toLowerCase();
}

export function ToolExplorer({
  tools,
  categories,
}: {
  tools: Tool[];
  categories: Category[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [scope, setScope] = useState<Scope>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return tools.filter((tool) => {
      if (scope !== "all" && !matchScope(tool, scope)) return false;
      if (category !== "all" && tool.category_slug !== category) return false;
      if (!tokens.length) return true;
      const haystack = toHaystack(tool);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [tools, category, query, scope]);

  const reset = useCallback(() => {
    setQuery("");
    setCategory("all");
    setScope("all");
  }, []);

  useEffect(() => {
    function onSearch(event: Event) {
      const detail = (event as CustomEvent<unknown>).detail as
        | string
        | { query?: string; category?: string }
        | undefined;
      if (typeof detail === "string") {
        setQuery(detail);
        setCategory("all");
        setScope("all");
      } else if (detail && typeof detail === "object") {
        if (detail.query !== undefined) setQuery(detail.query);
        if (detail.category !== undefined) setCategory(detail.category);
        setScope("all");
      }
    }

    function onCategory(event: Event) {
      const detail = (event as CustomEvent<{ category?: string }>).detail;
      setCategory(detail?.category ?? "all");
      setQuery("");
      setScope("all");
    }

    window.addEventListener("tool-search", onSearch);
    window.addEventListener("tool-category", onCategory);
    return () => {
      window.removeEventListener("tool-search", onSearch);
      window.removeEventListener("tool-category", onCategory);
    };
  }, []);

  // ⌘K / Ctrl+K mirrors the hint printed in the search box.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeCategory = categories.find((item) => item.slug === category);
  const activeScope = scopes.find((item) => item.id === scope);

  return (
    <section className="section" id="discover">
      <div className="container">
        <div className="section-heading row-heading">
          <div>
            <p className="section-kicker">探索工具</p>
            <h2>从需求出发，不被数量淹没</h2>
          </div>
          <p>每个工具都经过清晰分类；点开任意一个，都能看到价格、中文支持与国内可用性。</p>
        </div>

        <div className="explorer-panel">
          <div className="search-box compact">
            <Search size={20} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="explorer-search">
              在工具库中搜索
            </label>
            <input
              ref={inputRef}
              id="explorer-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && query) {
                  event.preventDefault();
                  setQuery("");
                }
              }}
              placeholder="搜索名称或用途…"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="clear-search"
                aria-label="清空搜索"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
              >
                <X size={15} />
              </button>
            ) : (
              <kbd aria-hidden="true">⌘ K</kbd>
            )}
          </div>

          <div className="view-tabs" role="group" aria-label="快速筛选">
            {scopes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="view-tab"
                aria-pressed={scope === item.id}
                onClick={() => setScope(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="filter-row" role="group" aria-label="按分类筛选">
            <span className="filter-label">
              <SlidersHorizontal size={16} aria-hidden="true" /> 筛选
            </span>
            <button
              type="button"
              className="filter"
              aria-pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              全部
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter"
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="results-meta">
          <span aria-live="polite" aria-atomic="true">
            找到 <strong>{results.length}</strong> 个工具
            {activeCategory ? ` · ${activeCategory.name}` : ""}
            {scope !== "all" && activeScope ? ` · ${activeScope.label}` : ""}
            {query ? ` · 匹配“${query}”` : ""}
          </span>
          <span>按编辑精选排序</span>
        </div>

        {results.length ? (
          <div className="tool-grid">
            {results.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <EmptyState
            query={query}
            onReset={reset}
            onSuggest={(value) => {
              // suggestions must also drop the active category, otherwise an
              // empty category keeps filtering them out
              setCategory("all");
              setQuery(value);
            }}
          />
        )}
      </div>
    </section>
  );
}

function EmptyState({
  query,
  onReset,
  onSuggest,
}: {
  query: string;
  onReset: () => void;
  onSuggest: (value: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="empty-state" role="status">
      <strong>{query ? `没有找到与“${query}”匹配的工具` : "这个分类下还没有收录工具"}</strong>
      <p>换一个更短的关键词，或从下面这些常见需求开始。</p>
      <div className="empty-actions">
        {suggestions.map((item) => (
          <button key={item} type="button" onClick={() => onSuggest(item)}>
            {item}
          </button>
        ))}
        <button type="button" onClick={onReset}>
          显示全部工具
        </button>
      </div>
    </div>
  );
}
