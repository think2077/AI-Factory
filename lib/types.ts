export type Category = {
  id: number;
  name: string;
  slug: string;
  icon: string;
  description: string;
  sort_order: number;
};

/** 可下载的技能包 / 资源包。静态站只托管静态文件，不做鉴权或计次。 */
export type DownloadAsset = {
  label: string;
  url: string;
  /** 字节数，用于在按钮上显示体积 */
  size_bytes?: number;
  format?: string;
  license?: string;
  note?: string;
};

export type Tool = {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  /** 可选：没有独立官网的自制技能包可留空，详情页不渲染官网按钮 */
  website_url?: string;
  logo_url: string | null;
  category_id: number;
  category_name: string;
  category_slug: string;
  pricing: "free" | "freemium" | "paid";
  supports_chinese: boolean;
  available_in_china: boolean;
  featured: boolean;
  /** 可选：详情页「适合这些场景」，不填时使用兜底文案 */
  use_cases?: string[];
  /** 可选：详情页「使用提示」 */
  editor_note?: string;
  /** 可选：内网 / 私有部署地址，详情页渲染成可点击的标签 */
  internal_url?: string;
  /** 可选：内网标签文案，默认「内网地址」 */
  internal_label?: string;
  /** 可选：详情页下载区（技能包、规则包等） */
  download?: DownloadAsset;
};
