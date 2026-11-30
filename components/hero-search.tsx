"use client";

import { FormEvent, useState } from "react";
import { Search } from "lucide-react";
import { searchTools } from "@/lib/ui-events";

const popular = [
  { label: "AI 视频", query: "视频" },
  { label: "免费能用", query: "免费" },
  { label: "编程助手", query: "编程" },
  { label: "国内可用", query: "国内" },
  { label: "做 PPT", query: "PPT" },
];

export function HeroSearch() {
  const [query, setQuery] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    searchTools(query.trim());
  }

  return (
    <>
      <form
        className="search-box hero-search"
        role="search"
        aria-label="搜索 AI 工具"
        onSubmit={submit}
      >
        <Search size={22} aria-hidden="true" />
        <label className="visually-hidden" htmlFor="hero-search-input">
          搜索 AI 工具
        </label>
        <input
          id="hero-search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="你今天想完成什么？"
          autoComplete="off"
        />
        <button type="submit">搜索工具</button>
      </form>

      <div className="popular-searches">
        <span id="popular-label">热门：</span>
        <div role="group" aria-labelledby="popular-label" style={{ display: "contents" }}>
          {popular.map((item) => (
            <button key={item.query} type="button" onClick={() => searchTools(item.query)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
