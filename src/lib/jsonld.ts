import { SITE_LINKS, getWikiUrl } from './links';
import { getHtmlLang, type Lang } from '../i18n/utils';
import type { ui, defaultLang } from '../i18n/ui';

type TranslationKey = keyof typeof ui[typeof defaultLang];

/**
 * 全站共享的稳定实体 @id 锚点，用于将首页、文章页和资源页归并到同一知识图谱实体。
 */
export const ENTITY_IDS = {
  organization: 'https://nextmatrix.app/#organization',
  software: 'https://nodeauth.io/#software',
  website: (siteUrl: string, lang: Lang) =>
    `${siteUrl}${lang === 'cn' ? '/cn/#website' : '/#website'}`,
} as const;

export const OFFICIAL_SAME_AS = [
  SITE_LINKS.githubHub,
  SITE_LINKS.githubWorker,
  SITE_LINKS.iosAppStore,
  SITE_LINKS.androidPlay,
  SITE_LINKS.chromeExtension,
  SITE_LINKS.edgeExtension,
  SITE_LINKS.firefoxExtension,
];

interface BaseEntityParams {
  siteUrl: string;
  lang: Lang;
  ogImageUrl: string;
}

interface HomeJsonLdParams extends BaseEntityParams {
  canonicalUrl: string;
  title: string;
  description: string;
  t: (key: TranslationKey) => string;
}

/**
 * 全站共享基础实体节点：独立顶层 Organization + WebSite。
 */
export function buildBaseEntityNodes({
  siteUrl,
  lang,
  ogImageUrl,
}: BaseEntityParams): Record<string, unknown>[] {
  const htmlLang = getHtmlLang(lang);
  const homeUrl = lang === 'cn' ? `${siteUrl}/cn/` : `${siteUrl}/`;

  return [
    {
      '@type': 'Organization',
      '@id': ENTITY_IDS.organization,
      name: 'NextMatrix LLC',
      url: `${SITE_LINKS.companyBase}/`,
      // Google Rich Results 推荐 PNG/WebP 栅格图；后续如有独立正方形 logo.png 可替换此处
      logo: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
      email: 'support@nextmatrix.app',
      telephone: '+1-530-517-5797',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '30 N Gould St # R',
        addressLocality: 'Sheridan',
        addressRegion: 'WY',
        postalCode: '82801-6317',
        addressCountry: 'US',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@nextmatrix.app',
        url: SITE_LINKS.telegramBot,
        availableLanguage: ['English', 'Chinese'],
      },
      sameAs: [`${SITE_LINKS.companyBase}/`, SITE_LINKS.githubHub],
    },
    {
      '@type': 'WebSite',
      '@id': ENTITY_IDS.website(siteUrl, lang),
      name: 'NodeAuth',
      alternateName: ['NodeAuth 2FA', 'NodeAuth Authenticator'],
      url: homeUrl,
      inLanguage: htmlLang,
      publisher: { '@id': ENTITY_IDS.organization },
    },
  ];
}

/**
 * 官网首页完整实体图谱（@graph）：
 * Organization + WebSite + WebPage + SoftwareApplication + FAQPage
 */
export function buildHomeJsonLd({
  siteUrl,
  canonicalUrl,
  lang,
  title,
  description,
  ogImageUrl,
  t,
}: HomeJsonLdParams): Record<string, unknown> {
  const htmlLang = getHtmlLang(lang);
  const websiteId = ENTITY_IDS.website(siteUrl, lang);
  const webpageId = `${canonicalUrl}#webpage`;

  const faqItems = ([1, 2, 3, 4, 5, 6] as const).map((idx) => ({
    '@type': 'Question',
    name: t(`faq.q${idx}`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: t(`faq.a${idx}`),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildBaseEntityNodes({ siteUrl, lang, ogImageUrl }),
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: htmlLang,
        isPartOf: { '@id': websiteId },
        about: { '@id': ENTITY_IDS.software },
        mainEntity: { '@id': ENTITY_IDS.software },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': ENTITY_IDS.software,
        name: 'NodeAuth',
        alternateName: ['NodeAuth 2FA', 'NodeAuth Authenticator'],
        applicationCategory: 'SecurityApplication',
        applicationSubCategory: 'Two-Factor Authentication (2FA / TOTP / HOTP)',
        operatingSystem: 'iOS, Android, Chrome, Edge, Firefox, Web',
        inLanguage: htmlLang,
        description,
        url: canonicalUrl,
        downloadUrl: SITE_LINKS.iosAppStore,
        installUrl: SITE_LINKS.androidPlay,
        image: ogImageUrl,
        screenshot: ogImageUrl,
        isAccessibleForFree: true,
        featureList:
          lang === 'cn'
            ? [
                'iOS 与 Android 离线永久免费，免注册、无广告、0 追踪器',
                '支持 20+ 主流验证器与密码管理器本机无损导入（含 Google Auth / Steam .maFile）',
                '支持 9 种开放格式随时无损导出（.2fas / Aegis / Bitwarden / JSON / CSV）',
                'Chrome、Edge、Firefox 浏览器插件页内扫码与一键自动填充验证码',
                '端到端加密个人云盘同步与定时备份还原（iCloud / Google Drive / OneDrive / Dropbox / WebDAV / S3）',
                '支持 Cloudflare Workers / Docker 私有自建服务端 (BYOS)',
              ]
            : [
                'Always-free offline iOS & Android apps with no sign-up, ads, or trackers',
                'Local lossless import from 20+ authenticators and password managers including Google Authenticator & Steam .maFile',
                '9 open export formats anytime (.2fas, Aegis, Bitwarden, Proton Auth, Google Auth QR, JSON, CSV)',
                'Browser extension for Chrome, Edge, and Firefox with webpage QR capture and one-click OTP autofill',
                'End-to-end encrypted personal cloud sync and scheduled backups (iCloud, Google Drive, OneDrive, Dropbox, WebDAV, S3/R2)',
                'Optional self-hosted BYOS server on Cloudflare Workers or Docker',
              ],
        softwareHelp: {
          '@type': 'WebSite',
          url: getWikiUrl(lang),
        },
        sameAs: OFFICIAL_SAME_AS,
        offers: [
          {
            '@type': 'Offer',
            name: lang === 'cn' ? '免费本地版 (Mobile App)' : 'Free Local Mobile App',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: canonicalUrl,
          },
          {
            '@type': 'Offer',
            name: t('price.tier.monthly.name'),
            price: '1.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: SITE_LINKS.licenseMonthly,
          },
          {
            '@type': 'Offer',
            name: t('price.tier.annual.name'),
            price: '5.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: SITE_LINKS.licenseAnnual,
          },
          {
            '@type': 'Offer',
            name: t('price.tier.lifetime.name'),
            price: '9.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: SITE_LINKS.licenseLifetime,
          },
        ],
        publisher: { '@id': ENTITY_IDS.organization },
        author: { '@id': ENTITY_IDS.organization },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        inLanguage: htmlLang,
        isPartOf: { '@id': webpageId },
        mainEntity: faqItems,
      },
    ],
  };
}

/**
 * 安全序列化 JSON-LD，转义 '<' 防止闭合 </script> 引发 HTML 破坏或 XSS。
 */
export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}
