import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import { CategoryStrip } from "@/components/category-strip";
import { GuideLinks } from "@/components/guide-links";
import { Header } from "@/components/header";
import { HeroSearch } from "@/components/hero-search";
import { ToolExplorer } from "@/components/tool-explorer";
import { categories, tools } from "@/lib/data";

export default function Home() {
  const featured = tools.filter((tool) => tool.featured).slice(0, 3);
  const counts = Object.fromEntries(
    categories.map((category) => [
      category.slug,
      tools.filter((tool) => tool.category_slug === category.slug).length,
    ])
  );

  return (
    <main>
      <Header />

      <section className="hero">
        <div className="hero-glow glow-one" aria-hidden="true" />
        <div className="hero-glow glow-two" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-badge">
              <Sparkles size={15} aria-hidden="true" /> 每周人工精选与更新
            </div>
            <h1>
              找到真正<br />
              <span>好用的 AI 工具</span>
            </h1>
            <p className="hero-lede">
              不再浏览无尽的工具列表。按你的任务、预算和使用环境，快速找到最合适的 AI 产品。
            </p>
            <HeroSearch />
            <div className="trust-row">
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> 清晰价格
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> 国内可用性
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" /> 真实场景
              </span>
            </div>
          </div>

          <div className="hero-showcase" aria-label="编辑精选工具">
            <div className="showcase-label">
              <TrendingUp size={16} aria-hidden="true" /> 本周上升最快
            </div>
            {featured.map((tool, index) => (
              <Link
                href={`/tools/${tool.slug}`}
                className={`showcase-card card-${index + 1}`}
                key={tool.id}
              >
                <span className="showcase-logo" aria-hidden="true">
                  {tool.name.slice(0, 2)}
                </span>
                <span>
                  <strong>{tool.name}</strong>
                  <small>{tool.tagline}</small>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
            <div className="showcase-note">
              <span>{tools.length}</span> 个工具已完成结构化整理
            </div>
          </div>
        </div>
      </section>

      <CategoryStrip categories={categories} counts={counts} />

      <div id="featured">
        <ToolExplorer tools={tools} categories={categories} />
      </div>

      <section className="guide-section" id="guides">
        <div className="container guide-panel">
          <div>
            <p className="section-kicker light">新手指南</p>
            <h2>
              不知道选哪个？
              <br />
              从具体任务开始。
            </h2>
          </div>
          <GuideLinks />
        </div>
      </section>

      <footer>
        <div className="container footer-row">
          <div className="brand">
            <span className="brand-mark">
              <img src="/brand/logo-mark.png" alt="" width={30} height={29} decoding="async" />
            </span>
            AI Factory
          </div>
          <p>精选，而不是堆砌。让每个 AI 工具都有清晰的使用理由。</p>
          <span>© 2026 AI Factory</span>
        </div>
      </footer>
    </main>
  );
}
