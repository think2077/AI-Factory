import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Download, ExternalLink, Globe2, Server, Sparkles } from "lucide-react";
import { Header } from "@/components/header";
import { ToolCard } from "@/components/tool-card";
import { getRelatedTools, getToolBySlug, tools } from "@/lib/data";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export const dynamicParams = false;

/** 691145 → 675 KB，避免在按钮上写一长串字节数 */
function formatBytes(bytes?: number) {
  if (!bytes) return null;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "工具未找到" };
  return {
    title: tool.name,
    description: `${tool.name}：${tool.tagline}。${tool.description}`,
  };
}

export default async function ToolDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = getRelatedTools(tool);
  const pricing = { free: "完全免费", freemium: "提供免费试用", paid: "付费工具" }[tool.pricing];
  const useCases =
    tool.use_cases ?? [
      "快速完成重复或耗时的内容任务",
      "探索创意方案并生成可继续编辑的初稿",
      "通过 AI 辅助提升个人学习与工作效率",
    ];
  const editorNote =
    tool.editor_note ?? "先用一个真实的小任务体验，确认它真的省时间，再考虑长期使用。";

  return (
    <main>
      <Header />

      <section className="detail-hero">
        <div className="container">
          <Link href="/#discover" className="back-link">
            <ArrowLeft size={17} aria-hidden="true" /> 返回工具库
          </Link>

          <div className="detail-layout">
            <div className="detail-main">
              <div className="detail-title-row">
                <div className="detail-logo" aria-hidden="true">
                  {tool.logo_url ? (
                    <img src={tool.logo_url} alt="" loading="eager" decoding="async" />
                  ) : (
                    tool.name.slice(0, 2)
                  )}
                </div>
                <div>
                  <p className="eyebrow">{tool.category_name}</p>
                  <h1>{tool.name}</h1>
                </div>
              </div>

              <p className="detail-tagline">{tool.tagline}</p>

              <div className="tags large">
                <span className="tag">{pricing}</span>
                {tool.supports_chinese && (
                  <span className="tag">
                    <Check size={13} aria-hidden="true" /> 支持中文
                  </span>
                )}
                {tool.available_in_china && (
                  <span className="tag">
                    <Globe2 size={13} aria-hidden="true" /> 国内可用
                  </span>
                )}
                {tool.internal_url && (
                  <a
                    className="tag tag-link"
                    href={tool.internal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="跳转到内网部署"
                  >
                    <Server size={13} aria-hidden="true" /> {tool.internal_label ?? "内网地址"}
                  </a>
                )}
              </div>

              <div className="detail-actions">
                {tool.website_url && (
                  <a
                    className="primary-button visit-button"
                    href={tool.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    访问官方网站
                    <ExternalLink size={17} aria-hidden="true" />
                  </a>
                )}

              </div>
            </div>

            <aside className="detail-facts" aria-label="工具概况">
              <span>
                <strong>{tool.category_name}</strong>工具分类
              </span>
              <span>
                <strong>{tool.featured ? "编辑精选" : "实用收录"}</strong>推荐状态
              </span>
              <span>
                <strong>人工整理</strong>信息来源
              </span>

              {tool.download && (
                <div className="detail-download">
                  <span className="detail-download-label">资源</span>
                  <a
                    className="download-button"
                    href={tool.download.url}
                    download={tool.download.url.startsWith("/") ? true : undefined}
                    target={tool.download.url.startsWith("/") ? undefined : "_blank"}
                    rel={tool.download.url.startsWith("/") ? undefined : "noopener noreferrer"}
                  >
                    <Download size={16} aria-hidden="true" />
                    {tool.download.label}
                  </a>
                  <p className="detail-download-facts">
                    {[tool.download.format, formatBytes(tool.download.size_bytes), tool.download.license && `${tool.download.license} 许可`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {tool.download.note && <p className="download-note">{tool.download.note}</p>}
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-content">
          <article className="detail-body">
            <p className="section-kicker">工具介绍</p>
            <h2>{tool.name} 可以帮你做什么？</h2>
            <p>{tool.description}</p>

            <h3>适合这些场景</h3>
            <ul>
              {useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <aside className="editor-note">
            <Sparkles size={18} aria-hidden="true" />
            <strong>使用提示</strong>
            <p>{editorNote}</p>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">相似工具</p>
              <h2>你可能也会喜欢</h2>
            </div>
            <div className="tool-grid">
              {related.map((item) => (
                <ToolCard key={item.id} tool={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <footer>
        <div className="container footer-row">
          <div className="brand">
            <span className="brand-mark">
              <img src="/brand/logo-mark.png" alt="" width={30} height={29} decoding="async" />
            </span>
            AI Factory
          </div>
          <p>精选，而不是堆砌。</p>
          <span>© 2026</span>
        </div>
      </footer>
    </main>
  );
}
