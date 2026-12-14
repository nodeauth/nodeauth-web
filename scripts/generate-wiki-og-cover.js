import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

/**
 * NodeAuth Wiki 官方 Open Graph 封面图生成脚本 (1200x630)
 * 纯矢量自包含渲染：与官网风格统一，精准覆盖三端（Mobile、Extension、BYOS）、数据迁移与零知识安全
 */
async function generateWikiOgCover() {
  const width = 1200;
  const height = 630;

  // 1. 定位官方矢量 SVG 图标
  let appSvgPath = path.resolve('app-ios.svg');
  if (!fs.existsSync(appSvgPath)) {
    appSvgPath = path.resolve('../app-ios.svg');
  }

  // 2. 将官方 app-ios.svg 渲染为高保真 64x64 并施加 Apple Squircle 连续圆角 (rx=14)
  const rawIconBuf = await sharp(appSvgPath)
    .resize(64, 64)
    .png()
    .toBuffer();

  const roundedIconSvg = `
  <svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="squircle">
        <rect width="64" height="64" rx="14" ry="14" />
      </clipPath>
    </defs>
    <g clip-path="url(#squircle)">
      <image href="data:image/png;base64,${rawIconBuf.toString('base64')}" width="64" height="64" />
    </g>
  </svg>
  `;

  const finalIconBuf = await sharp(Buffer.from(roundedIconSvg)).png().toBuffer();
  const iconBase64 = `data:image/png;base64,${finalIconBuf.toString('base64')}`;

  // 3. 构建全自包含排版矢量层
  const fullSvg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- 环境光渐变底色 -->
      <linearGradient id="ambient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F1F5F9" />
        <stop offset="60%" stop-color="#F8FAFC" />
        <stop offset="100%" stop-color="#EEF2FF" />
      </linearGradient>

      <!-- 白卡自然柔和环境光悬浮阴影 -->
      <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="14" stdDeviation="28" flood-color="#0F172A" flood-opacity="0.07" />
      </filter>

      <!-- 官网 Hero 同款紫蓝渐变 -->
      <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#9333EA" />
        <stop offset="100%" stop-color="#4F46E5" />
      </linearGradient>

      <!-- 图标柔和环境微光 -->
      <filter id="iconGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1D4ED8" flood-opacity="0.18" />
      </filter>
    </defs>

    <style>
      .font-sans {
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      }
      .brand-title { font-size: 30px; font-weight: 800; fill: #0F172A; letter-spacing: -0.02em; }
      .badge-bg { fill: #EFF6FF; stroke: #BFDBFE; stroke-width: 1; rx: 13; }
      .badge-text { font-size: 11px; font-weight: 700; fill: #1D4ED8; letter-spacing: 0.05em; }
      .hero-title-dark { font-size: 32px; font-weight: 800; fill: #0F172A; letter-spacing: -0.025em; }
      .hero-title-gradient { font-size: 32px; font-weight: 800; fill: url(#heroGradient); letter-spacing: -0.025em; }
      .desc-text { font-size: 14.5px; font-weight: 450; fill: #475569; line-height: 1.45; letter-spacing: -0.01em; }
      .card-bg { fill: #F8FAFC; stroke: #E2E8F0; stroke-width: 1.2; rx: 12; }
      .card-title { font-size: 15px; font-weight: 700; fill: #0F172A; }
      .card-platform { font-size: 13px; font-weight: 500; fill: #64748B; }
      .card-feature { font-size: 12.5px; font-weight: 600; fill: #0D9488; }
      .footer-text { font-size: 13.5px; font-weight: 600; fill: #64748B; letter-spacing: 0.02em; }
    </style>

    <!-- 1. 背景底色与 Apple 居中悬浮白卡 -->
    <rect width="${width}" height="${height}" fill="url(#ambient)" />
    <rect x="77" y="77" width="1046" height="476" rx="24" fill="#FFFFFF" filter="url(#cardShadow)" stroke="#E2E8F0" stroke-width="1.2" />

    <!-- 2. Zone 1: 顶部 Header（图标 + 品牌名 + 胶囊 Badge） -->
    <g transform="translate(125, 112)">
      <g filter="url(#iconGlow)">
        <image href="${iconBase64}" x="0" y="0" width="64" height="64" />
      </g>
      <text x="78" y="42" class="font-sans brand-title">NodeAuth Wiki</text>
      <g transform="translate(310, 20)">
        <rect width="228" height="26" class="badge-bg" />
        <circle cx="14" cy="13" r="3.5" fill="#3B82F6" />
        <text x="26" y="17" class="font-sans badge-text">OFFICIAL KNOWLEDGE BASE &amp; DOCS</text>
      </g>
    </g>

    <!-- 3. Zone 2: 主标题 (准确反映三端与全生态，不窄化为纯 BYOS) -->
    <text x="125" y="214" class="font-sans hero-title-dark">Complete Guides &amp; Documentation Across</text>
    <text x="125" y="254" class="font-sans hero-title-gradient">Mobile, Extension &amp; BYOS.</text>

    <!-- 4. Zone 3: 核心描述 (均衡覆盖移动端、浏览器插件、3种同步模式、20+迁移与自建部署) -->
    <text x="125" y="294" class="font-sans desc-text">Step-by-step tutorials for iOS &amp; Android app setup, browser extension autofill, and 3 sync modes,</text>
    <text x="125" y="316" class="font-sans desc-text">covering 20+ vault migrations, zero-knowledge security principles, and optional self-hosted BYOS.</text>

    <!-- 5. Zone 4: 三大核心板块卡片 (客户端指南、数据迁移安全、BYOS私有部署) -->
    <g transform="translate(125, 348)">
      <!-- 卡片 1: Mobile & Extension -->
      <g transform="translate(0, 0)">
        <rect width="296" height="98" class="card-bg" />
        <text x="18" y="30" class="font-sans card-title">Mobile &amp; Extension</text>
        <text x="18" y="54" class="font-sans card-platform">iOS · Android · Browsers</text>
        <text x="18" y="78" class="font-sans card-feature">App Setup, AutoFill &amp; 3 Sync Modes</text>
      </g>

      <!-- 卡片 2: Data & Security -->
      <g transform="translate(322, 0)">
        <rect width="296" height="98" class="card-bg" />
        <text x="18" y="30" class="font-sans card-title">Data &amp; Security</text>
        <text x="18" y="54" class="font-sans card-platform">20+ Importers · 9 Exports</text>
        <text x="18" y="78" class="font-sans card-feature">Zero-Knowledge &amp; Cloud Backup</text>
      </g>

      <!-- 卡片 3: Self-Hosted BYOS -->
      <g transform="translate(644, 0)">
        <rect width="296" height="98" class="card-bg" />
        <text x="18" y="30" class="font-sans card-title">Self-Hosted BYOS</text>
        <text x="18" y="54" class="font-sans card-platform">Cloudflare · Docker · GitHub</text>
        <text x="18" y="78" class="font-sans card-feature">$0 Free Tier · Full Custody</text>
      </g>
    </g>

    <!-- 6. Zone 5: 底部信任背书栏 -->
    <text x="125" y="492" class="font-sans footer-text">wiki.nodeauth.io  ·  Official Documentation  ·  Interactive 2FA Tools  ·  by NextMatrix</text>
  </svg>
  `;

  // 4. 一步合成渲染为 1200x630 无损 PNG
  const finalImage = await sharp(Buffer.from(fullSvg))
    .png({ quality: 100, compressionLevel: 9 })
    .toBuffer();

  const targetPath = fs.existsSync(path.resolve('./nodeauth-wiki/docs/public'))
    ? path.resolve('./nodeauth-wiki/docs/public/og-cover.png')
    : path.resolve('../nodeauth-wiki/docs/public/og-cover.png');
  fs.writeFileSync(targetPath, finalImage);
  console.log(`[Success] Written to ${targetPath}`);

  // 同时同步一份到 dist（如果存在）
  const distPath = fs.existsSync(path.resolve('./nodeauth-wiki/docs/.vitepress/dist'))
    ? path.resolve('./nodeauth-wiki/docs/.vitepress/dist/og-cover.png')
    : path.resolve('../nodeauth-wiki/docs/.vitepress/dist/og-cover.png');
  if (fs.existsSync(path.dirname(distPath))) {
    fs.writeFileSync(distPath, finalImage);
    console.log(`[Success] Written to ${distPath}`);
  }
}

generateWikiOgCover().catch(err => {
  console.error('[Error] Failed to generate Wiki OG cover:', err);
  process.exit(1);
});
