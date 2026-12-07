# AI Factory

纯静态 AI 工具导航网站，包含本地搜索、分类筛选、工具详情和相关推荐，不需要数据库或后端服务。

## 本地启动

```bash
npm install
npm run dev
```

访问 http://localhost:3000。

## 新增工具

编辑 [`lib/data.ts`](./lib/data.ts)：

1. 在 `tools` 数组中追加工具信息。
2. 如需新分类，在 `categories` 数组中追加分类。
3. 工具数组的顺序就是首页默认排序（按分类成组排列）；`featured: true` 的前三项会显示在首屏精选区域，其余 featured 项在卡片上显示「编辑精选」角标。
4. 可选字段：`use_cases`（详情页「适合这些场景」）、`editor_note`（「使用提示」）、`download`（详情页下载区），不填则使用兜底文案或不显示。
5. 下载包放在 [`public/downloads/`](./public/downloads)，`download.url` 填 `/downloads/<文件名>`；站点是纯静态导出，只托管静态文件，不能做鉴权、计次或下载统计。外部资源（如 GitHub 仓库）直接填官方 `archive` 链接，不存副本。
6. 自制技能包若没有独立官网，`website_url` 可省略，详情页只显示下载按钮。
7. 新增分类时，`icon` 字段用到的 lucide 图标名需同时加到 [`components/icons.tsx`](./components/icons.tsx) 的 `iconMap` 里。

## 收录与筛选

当前收录 57 个工具、12 个分类。素材来自 [AI 工具集](https://ai-bot.cn/) 的分类库，但只保留满足以下条件的条目：

- 主流且仍在运营，官网可直接打开（提交前都做过访问校验）；
- 标注的价格、中文支持、国内可用性按实际体验填写，不按宣传口径写；
- 同一分类内数量控制在 4–6 个，避免变回「无尽列表」。

「链接一律填官网根域或官方产品页，不要填带推广参数的短链」——推广链会过期，也会让用户以为自己被带去了别的地方。

## 两级筛选

工具面板有两层筛选，可叠加使用：

1. **视角页签**（`有免费额度` / `国内直连` / `中文友好` / `编辑精选`）：回答「我要免费的、国内能用的」这类最常问的问题，实现在 `components/tool-explorer.tsx` 的 `scopes` 与 `matchScope()`。
2. **分类芯片**：12 个分类的横向 chip，与页签、搜索三者是 AND 关系。

列表卡片只呈现「图标 + 名称 + 一句描述」，价格、中文支持、国内可用性、编辑精选这些判断项统一放在详情页（`app/tools/[slug]/page.tsx`），避免列表被标签淹没。

所有搜索和筛选都在浏览器中完成，不会调用 API。

## 检查与静态导出

```bash
npm run typecheck
npm run build
```

生产构建会输出到 `out/`，可以部署到任意静态网站托管平台。构建启用了 `trailingSlash`，详情页会输出为 `out/tools/<slug>/index.html`，不需要服务器额外配置 `.html` 重写。

## 品牌资源

- `public/brand/logo-mark.png`：公司图标的透明底版本，用于导航栏与页脚。
- `app/icon.png`：站点图标（favicon），`app/apple-icon.png`：iOS 主屏幕图标（白底方形）。
- 配色取自图标本身：`#0B6FE8`（主蓝）、`#0B54B4`（深蓝文字色，对比度 7.1:1）、`#00C8E4`（青色点缀）。

## 设计规范

所有颜色、字号、圆角、间距、动效都定义在 [`app/globals.css`](./app/globals.css) 顶部的 `:root` 令牌里，换肤只需改变量，不要直接在组件里写十六进制色值。

- 交互统一为 220ms `cubic-bezier(0.22, 0.61, 0.36, 1)`，并在 `prefers-reduced-motion` 下自动关闭。
- 所有可交互控件保留 `:focus-visible` 焦点环，粘性头部用 `scroll-padding-top` 避免遮挡跳转目标。
- 分类选择、热门搜索与指南入口通过 [`lib/ui-events.ts`](./lib/ui-events.ts) 的自定义事件驱动工具面板，不依赖 URL 状态。

