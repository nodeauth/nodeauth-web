import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

/**
 * 展平 Sitemap 文件结构并为每个 URL 注入真实的 <lastmod> 更新时间：
 * 1. 文章页：直接读取 dist/<path>/index.html 中 JSON-LD 的 dateModified（与页面内 Schema 完全一致）
 * 2. 资源聚合页（/resources/、/cn/resources/）：取对应语言下所有文章的最新 dateModified
 * 3. 首页（/、/cn/）：取首页相关源码的 git 最后提交日期，缺失时回退至最新文章日期
 *
 * 注：刻意避免对所有页面统一写入构建当天的 new Date()，防止无实质改动时破坏 Google 对 <lastmod> 的信任度。
 */
const distDir = path.resolve('dist');
const sitemap0 = path.join(distDir, 'sitemap-0.xml');
const sitemapTarget = path.join(distDir, 'sitemap.xml');
const sitemapIndex = path.join(distDir, 'sitemap-index.xml');

function toDateOnly(isoLike) {
  const date = new Date(isoLike);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function readPageDateModified(pathname) {
  const htmlPath = path.join(distDir, pathname.replace(/^\/+/, ''), 'index.html');
  if (!fs.existsSync(htmlPath)) return null;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const match = html.match(/"dateModified":"([^"]+)"/);
  return match ? toDateOnly(match[1]) : null;
}

function getGitLastModDate(paths) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out ? toDateOnly(out) : null;
  } catch {
    return null;
  }
}

function maxDate(dates) {
  const valid = dates.filter(Boolean).sort();
  return valid.length > 0 ? valid[valid.length - 1] : null;
}

try {
  if (!fs.existsSync(sitemap0)) {
    console.warn('⚠️ Warning: sitemap-0.xml not found in dist, skipping flatten.');
    process.exit(0);
  }

  const rawXml = fs.readFileSync(sitemap0, 'utf8');
  const locMatches = [...rawXml.matchAll(/<loc>([^<]+)<\/loc>/g)];

  // 第一遍：收集所有文章页的真实 dateModified，并计算中英文各自最新更新时间
  const pageDateMap = new Map();
  const enArticleDates = [];
  const cnArticleDates = [];

  for (const [, loc] of locMatches) {
    const pathname = new URL(loc).pathname;
    const dateModified = readPageDateModified(pathname);
    if (dateModified) {
      pageDateMap.set(loc, dateModified);
      if (pathname.startsWith('/cn/')) {
        cnArticleDates.push(dateModified);
      } else {
        enArticleDates.push(dateModified);
      }
    }
  }

  const latestEnArticle = maxDate(enArticleDates);
  const latestCnArticle = maxDate(cnArticleDates);
  const latestAllArticles = maxDate([latestEnArticle, latestCnArticle]);
  const repoHeadDate = getGitLastModDate(['.']);

  const homeSharedFiles = [
    'src/components/Home.astro',
    'src/components/Hero.astro',
    'src/components/License.astro',
    'src/components/FAQ.astro',
    'src/i18n/ui.ts',
    'src/layouts/Layout.astro',
    'src/lib/jsonld.ts',
    'src/lib/links.ts',
  ];
  const enHomeDate =
    getGitLastModDate(['src/pages/index.astro', ...homeSharedFiles]) ||
    latestEnArticle ||
    repoHeadDate;
  const cnHomeDate =
    getGitLastModDate(['src/pages/cn/index.astro', ...homeSharedFiles]) ||
    latestCnArticle ||
    repoHeadDate;
  const enResourcesDate =
    maxDate([latestEnArticle, getGitLastModDate(['src/pages/resources.astro'])]) || repoHeadDate;
  const cnResourcesDate =
    maxDate([latestCnArticle, getGitLastModDate(['src/pages/cn/resources.astro'])]) || repoHeadDate;

  const fallbackDate = latestAllArticles || repoHeadDate || toDateOnly(new Date().toISOString());

  // 第二遍：为每个 <url> 节点注入对应 <lastmod>
  let injectedCount = 0;
  const enrichedXml = rawXml.replace(/<url>([\s\S]*?)<\/url>/g, (full, inner) => {
    const locMatch = inner.match(/<loc>([^<]+)<\/loc>/);
    if (!locMatch) return full;

    const loc = locMatch[1];
    const pathname = new URL(loc).pathname;

    let lastmod = pageDateMap.get(loc);
    if (!lastmod) {
      if (pathname === '/') lastmod = enHomeDate;
      else if (pathname === '/cn/') lastmod = cnHomeDate;
      else if (pathname === '/resources/') lastmod = enResourcesDate;
      else if (pathname === '/cn/resources/') lastmod = cnResourcesDate;
      else lastmod = fallbackDate;
    }

    if (!lastmod) return full;
    injectedCount += 1;

    const cleanedInner = inner.replace(/<lastmod>[^<]*<\/lastmod>/g, '');
    return `<url>${cleanedInner.replace('</loc>', `</loc><lastmod>${lastmod}</lastmod>`)}</url>`;
  });

  fs.writeFileSync(sitemapTarget, enrichedXml, 'utf8');
  console.log(`✅ Generated standalone sitemap.xml (urlset) with <lastmod> for ${injectedCount} URLs`);

  fs.unlinkSync(sitemap0);
  if (fs.existsSync(sitemapIndex)) {
    fs.unlinkSync(sitemapIndex);
  }
  console.log('🧹 Cleaned up sitemap-0.xml and sitemap-index.xml');
} catch (error) {
  console.error('❌ Failed to flatten sitemap:', error);
  process.exit(1);
}
