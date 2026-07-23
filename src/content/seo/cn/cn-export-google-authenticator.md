---
title: "谷歌验证器（Google Authenticator）导出密钥完整教程：批量二维码转 JSON 与离线备份"
seoTitle: "谷歌验证器怎么导出密钥？批量二维码转 JSON 与 .2fas | NodeAuth"
description: "谷歌验证器默认只支持生成批量迁移二维码、无法直接导出 JSON 或 CSV。使用 Always Free NodeAuth 手机端本机离线扫码解析，一分钟免费导出标准 JSON、.2fas、Aegis 与 CSV。"
section: "guides"
lang: "cn"
enPath: "/guides/export-google-authenticator/"
primaryKeyword: "谷歌验证器导出"
secondaryKeywords:
  - "谷歌验证器二维码"
  - "google authenticator 密钥"
  - "google 身份验证器二维码"
  - "身份验证器密钥"
pubDate: 2026-12-06
updatedDate: 2026-12-06
ctaVariant: "download-mobile"
ctaTitle: "把谷歌验证器里的账号一次导出为开放格式，再也不怕被封闭应用困住。"
ctaDesc: "Always Free NodeAuth 手机端（iOS / Google Play / 官方 Android APK 直装）免注册、无广告、0 Exodus 追踪器，本地直读谷歌迁移二维码并免费导出 10 种开放格式。"
verdict:
  headline: "用 NodeAuth 本机离线直读谷歌迁移二维码，即可无损转为 JSON、CSV、.2fas 等开放格式，BYOS 端更支持打印 HTML 纸质备份。"
  summary: "Google Authenticator 只提供了面向自家 App 之间搬家的「导出账号二维码（otpauth-migration://）」，没有提供 JSON、CSV 或明文密钥导出按钮。把这组二维码扫入 NodeAuth 永久免费手机端，所有解码 100% 在本机完成，随即免费解锁 10 种开放导出格式，还能接上电脑扩展和 6 大个人网盘。"
  bestFor: "希望把谷歌验证器密钥导出备份、或者迁往跨平台验证器与个人网盘的用户"
  highlights:
    - "本机直接扫描或相册识别谷歌「导出账号」生成的批量迁移二维码"
    - "Always Free 手机端（0 Exodus 追踪器、App Store「Data Not Collected」）免费导出 10 种开放格式"
    - "免费支持导出明文/加密 JSON、CSV、.2fas、Aegis .json、Bitwarden、Proton Auth（BYOS 端另支持可打印 HTML 报告）"
    - "迁移全程断网离线可操作，私钥绝不上传到任何第三方解析网站"
comparison:
  title: "导出谷歌验证器密钥的常见方式对比"
  columns:
    - "NodeAuth 手机端"
    - "谷歌验证器原生导出"
    - "开源桌面解码脚本 (如 Python/网页)"
  rows:
    - feature: "支持导出 JSON / CSV / 明文密钥"
      values:
        - "支持（免费开放导出 + BYOS 可打印 HTML 纸质备份）"
        - "不支持（仅生成专有批量二维码）"
        - "需要自行拍照、投屏并运行脚本"
    - feature: "操作门槛与防泄密风险"
      values:
        - "App 内直接扫码或选相册图片，本机完成（0 联网要求）"
        - "旧机扫新机"
        - "误用第三方在线解码网站有泄露全库风险"
    - feature: "导出后能否直接当日常验证器用"
      values:
        - "能（顺便解锁 6 大网盘与浏览器自动填码）"
        - "需另找接收工具"
        - "仅得到文本，仍需再导入其他 App"
faqs:
  - q: "为什么谷歌验证器一次导出超过 10 个账号就会生成好几张二维码？"
    a: "受单张二维码像素容量限制，Google Authenticator 的批量迁移协议（otpauth-migration://）每次最多打包约 10 条记录；如果账号较多，屏幕会依次轮播多张二维码，使用 NodeAuth 扫码时按顺序连续扫完即可全部合并导入。"
  - q: "用在线网页工具解析谷歌验证器导出二维码安全吗？"
    a: "不安全。谷歌导出二维码里包含你全部账号的原始 Base32 密钥，一旦上传到陌生的公共解析网页就等于交出所有账号的二次验证权。NodeAuth 是离线本地解析（经实测 0 Exodus 追踪器），你可以完全开启飞行模式在手机本地扫码导入和导出。"
  - q: "导出功能在 NodeAuth 里需要付费开通 Pro 吗？"
    a: "不需要。无论是本机导入谷歌迁移二维码，还是导出 .2fas、Aegis .json、Bitwarden、Proton Auth、明文/加密 JSON、OTPAuth 文本和 CSV，在 NodeAuth 手机端均属 Always Free 永久免费功能（自建 BYOS 网页端还可打印 HTML 纸质备份存 PDF）。"
relatedPaths:
  - "/cn/guides/transfer-google-authenticator-new-phone/"
  - "/cn/guides/google-authenticator-pc/"
  - "/cn/guides/backup-and-recover-2fa-codes/"
---

用过 **谷歌验证器（Google Authenticator）** 的人都知道它有个让人头疼的设计：你可以用「转移账号」功能把数据搬到另一部手机的谷歌验证器里，但你**找不到任何导出成 JSON、CSV 或通用备份文件的按钮**。

万一你想做一份离线冷备份放进保险箱、或者想把密钥迁往支持电脑浏览器插件或群晖 WebDAV 的验证器，手里只有一张包含 `otpauth-migration://` 的加密聚合二维码，往往不得不去 GitHub 找脚本手动拆解。

## 为什么不要随便用公共网站解密谷歌二维码，而是用 NodeAuth

- **彻底离线、绝不上云**：NodeAuth Always Free 手机端内置对 Google 批量迁移二维码编码的原生本机解析器。哪怕把手机切到**飞行模式**，也能完成扫码解密并安全存进本地库；软件经实测 **0 Exodus 追踪器**，App Store 标注 **「Data Not Collected」**。
- **一步转为多种通用开放格式**：导入后无需自己写 Python 脚本，直接在 App 内免费导出 **明文/加密 JSON、CSV、Aegis `.json`、`.2fas`、Bitwarden、Proton Auth** 与 **OTPAuth 文本**（自建 BYOS 网页端还可生成 **可打印 HTML 纸质备份**，浏览器直接打印或存成 PDF）。
- **顺便解决后续的电脑端与换机问题**：如果不止想导出一份文件，你还可以直接把 NodeAuth 当作主力验证器，升级 Pro（`\$9.99` 终身买断）后同步到坚果云/群晖 WebDAV 与 Chrome/Edge 扩展。

## 4 步将谷歌验证器导出为开放备份文件

1. **在谷歌验证器生成迁移二维码**：打开 Google Authenticator，点击右上角菜单（或左上角菜单）进入 **「转移账号」->「导出账号」**，勾选要导出的账号并点击下一步（账号超过 10 个时会自动拆分为多张二维码）。
2. **安装并打开 NodeAuth 手机版**：在目标手机（iOS 或 [官方 Android APK](https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk)）打开 NodeAuth，免注册直接点击右上角 `+` 号扫一扫（同一台手机可先截屏或使用「从相册选择二维码」，导出完成后记得立即删除相册截图）。
3. **完成本机迁入核对**：核对导入的账号名称与 6 位动态验证码与原谷歌验证器一致。
4. **导出你需要的任意格式**：进入底部 **「数据 -> 导出备份」**，选择你需要的开放格式（如通用加密 JSON、CSV 表格、Aegis `.json` 或 `.2fas`）即可离线保存。
