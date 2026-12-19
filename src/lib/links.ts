/**
 * Single source of truth for NodeAuth official external links.
 */
export const SITE_LINKS = {
  iosAppStore: 'https://apps.apple.com/app/id6820337516',
  androidPlay: 'https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth',
  androidApk: 'https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk',
  chromeExtension: 'https://chromewebstore.google.com/detail/nodeauth/ejknfokfdojopelcbidgchnopeapnjgd',
  edgeExtension: 'https://microsoftedge.microsoft.com/addons/detail/nodeauth/bclpbakllopgjhelikbhccpjkgbmfpgd',
  firefoxExtension: 'https://addons.mozilla.org/en-US/firefox/addon/nodeauth/',
  demo: 'https://demo.nodeauth.io',
  tools: 'https://tools.nodeauth.io',
  licensePortal: 'https://license.nextmatrix.app',
  licenseMonthly: 'https://license.nextmatrix.app/?product=nodeauth&tier=pro_monthly',
  licenseAnnual: 'https://license.nextmatrix.app/?product=nodeauth&tier=pro_annual',
  licenseLifetime: 'https://license.nextmatrix.app/?product=nodeauth&tier=pro_lifetime',
  githubHub: 'https://github.com/nextmatrixllc/nodeauth',
  githubWorker: 'https://github.com/nodeauth/nodeauth-byos',
  decryptBackupScript: 'https://github.com/nodeauth/nodeauth-byos/blob/main/scripts/decrypt_backup.js',
  wikiBase: 'https://wiki.nodeauth.io',
  companyBase: 'https://nextmatrix.app',
  telegramBot: 'https://t.me/NodeAuthBot',
  partnerPortal: 'https://partner.nextmatrix.app',
} as const;

export function getWikiUrl(lang: string, subpath = ''): string {
  const cleanSub = subpath.replace(/^\/+/, '');
  const prefix = lang === 'cn' ? '/cn' : '';
  return cleanSub ? `${SITE_LINKS.wikiBase}${prefix}/${cleanSub}` : `${SITE_LINKS.wikiBase}${prefix}/`;
}

export function getFirefoxExtensionUrl(lang: string): string {
  return lang === 'cn'
    ? 'https://addons.mozilla.org/zh-CN/firefox/addon/nodeauth/'
    : SITE_LINKS.firefoxExtension;
}
