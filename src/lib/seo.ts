import { getCollection, type CollectionEntry } from 'astro:content';
import { ENTITY_IDS } from './jsonld';

export type SeoSection = 'alternatives' | 'compare' | 'use-cases' | 'guides' | 'blog';
export type SeoEntry = CollectionEntry<'seo'>;

export type SeoLang = 'en' | 'cn';

export const SECTION_LABELS: Record<SeoSection, { label: string; description: string }> = {
  alternatives: {
    label: 'Alternatives',
    description: 'Upgrade paths from discontinued, locked-in, or mobile-only authenticators.',
  },
  compare: {
    label: 'Comparisons',
    description: 'Side-by-side comparisons of personal cloud sync, desktop autofill, backups, and pricing.',
  },
  'use-cases': {
    label: 'Use Cases',
    description: 'Cloudflare Workers BYOS, Chrome/Edge/Firefox autofill, Mac/PC workflows, and gaming tokens.',
  },
  guides: {
    label: 'Migration Guides',
    description: 'Step-by-step zero-data-loss imports including Steam .maFile, Google Authenticator, and backups.',
  },
  blog: {
    label: 'Security & Recovery',
    description: 'How TOTP, HOTP, zero-knowledge encryption, and offline recovery work under the hood.',
  },
};

export const SECTION_LABELS_CN: Record<SeoSection, { label: string; description: string }> = {
  alternatives: {
    label: '竞品替代',
    description: '从停更、强绑账号或国内受限的旧验证器平滑升级到 NodeAuth。',
  },
  compare: {
    label: '对比评测',
    description: '个人网盘同步、桌面自动填码、开放导出格式与买断制价格的客观横评。',
  },
  'use-cases': {
    label: '场景方案',
    description: '群晖 WebDAV 同步、Cloudflare Workers 自建、国内安卓 APK 直装、浏览器自动填码与游戏令牌。',
  },
  guides: {
    label: '迁移指南',
    description: 'Steam .maFile、谷歌验证器、微软验证器换机迁移与防丢备份实操教程。',
  },
  blog: {
    label: '原理与安全',
    description: '深入拆解 TOTP、HOTP、零知识加密与离线恢复底层原理。',
  },
};

export function getSectionLabels(lang: SeoLang = 'en') {
  return lang === 'cn' ? SECTION_LABELS_CN : SECTION_LABELS;
}

export function getEntrySlug(entry: SeoEntry): string {
  const raw = entry.data.slug
    ? entry.data.slug
    : (() => {
        const cleanId = entry.id.replace(/\.md$/i, '');
        const parts = cleanId.split('/');
        return parts[parts.length - 1];
      })();
  return entry.data.lang === 'cn' ? raw.replace(/^cn-/, '') : raw;
}

export function getEntryPath(entry: SeoEntry): string {
  const prefix = entry.data.lang === 'cn' ? '/cn' : '';
  return `${prefix}/${entry.data.section}/${getEntrySlug(entry)}/`;
}

export async function getPublishedSeoEntries(lang: SeoLang = 'en'): Promise<SeoEntry[]> {
  const entries = await getCollection('seo');
  return entries
    .filter((entry) => !entry.data.draft && entry.data.lang === lang)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export async function getStaticPathsForSection(section: SeoSection, lang: SeoLang = 'en') {
  const entries = await getPublishedSeoEntries(lang);
  return entries
    .filter((entry) => entry.data.section === section)
    .map((entry) => ({
      params: { slug: getEntrySlug(entry) },
      props: { entry },
    }));
}

export async function getRelatedEntries(entry: SeoEntry): Promise<SeoEntry[]> {
  const lang = entry.data.lang ?? 'en';
  const all = await getPublishedSeoEntries(lang);
  const currentPath = getEntryPath(entry);
  const byPath = new Map(all.map((item) => [getEntryPath(item), item]));

  const explicit = entry.data.relatedPaths
    .map((path) => byPath.get(path.endsWith('/') ? path : `${path}/`))
    .filter((item): item is SeoEntry => Boolean(item) && getEntryPath(item) !== currentPath);

  if (explicit.length >= 3) return explicit.slice(0, 3);

  const seen = new Set([currentPath, ...explicit.map(getEntryPath)]);
  const fallback = all.filter((item) => !seen.has(getEntryPath(item)));
  return [...explicit, ...fallback].slice(0, 3);
}

export function buildArticleJsonLd(entry: SeoEntry, siteUrl: string) {
  const lang = entry.data.lang ?? 'en';
  const isCn = lang === 'cn';
  const pageUrl = `${siteUrl}${getEntryPath(entry)}`;
  const sectionLabel = getSectionLabels(lang)[entry.data.section].label;

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: entry.data.title,
      description: entry.data.description,
      datePublished: entry.data.pubDate.toISOString(),
      dateModified: (entry.data.updatedDate ?? entry.data.pubDate).toISOString(),
      mainEntityOfPage: pageUrl,
      inLanguage: isCn ? 'zh-CN' : 'en',
      author: {
        '@type': 'Organization',
        '@id': ENTITY_IDS.organization,
        name: 'NextMatrix LLC',
        url: 'https://nextmatrix.app/',
      },
      publisher: {
        '@type': 'Organization',
        '@id': ENTITY_IDS.organization,
        name: 'NextMatrix LLC',
        url: 'https://nextmatrix.app/',
      },
      isPartOf: {
        '@id': ENTITY_IDS.website(siteUrl, lang),
      },
      about: {
        '@type': 'SoftwareApplication',
        '@id': ENTITY_IDS.software,
        name: 'NodeAuth',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'iOS, Android, Chrome, Edge, Firefox, Web',
        url: isCn ? 'https://nodeauth.io/cn/' : 'https://nodeauth.io/',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isCn ? '首页' : 'Home',
          item: isCn ? `${siteUrl}/cn/` : `${siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: isCn ? '产品指南' : 'Resources',
          item: isCn ? `${siteUrl}/cn/resources/` : `${siteUrl}/resources/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${sectionLabel}: ${entry.data.title}`,
          item: pageUrl,
        },
      ],
    },
  ];

  if (entry.data.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: entry.data.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return schemas;
}
