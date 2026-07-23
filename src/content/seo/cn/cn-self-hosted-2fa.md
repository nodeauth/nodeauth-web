---
title: "开源私有自建 2FA 验证器：Cloudflare Workers 免费额度与 Docker BYOS 部署方案"
seoTitle: "自建 2FA 验证器：Cloudflare Workers 与 Docker BYOS 部署 | NodeAuth"
description: "想完全掌控私有 2FA 数据库、又要避免单点宕机导致锁死？NodeAuth BYOS 支持 Cloudflare Workers + D1（$0 服务器费用）或 Docker 私有搭建，手机端自带离线缓存与离线解密脚本。"
section: "use-cases"
lang: "cn"
enPath: "/use-cases/self-hosted-2fa/"
primaryKeyword: "自建 2fa 验证器"
secondaryKeywords:
  - "docker 2fa"
  - "自建 2fa"
  - "cloudflare workers 2fa"
pubDate: 2026-12-06
updatedDate: 2026-12-06
ctaVariant: "byos-deploy"
ctaTitle: "部署完全属于你的私有 2FA 服务端 — Cloudflare 免费额度即可跑起来。"
ctaDesc: "开源 nodeauth-byos 支持 Cloudflare Workers + D1（$0 服务器费用）或 Docker 部署；搭配 Always Free 手机端（0 Exodus 追踪器）离线缓存，彻底告别自建宕机锁死焦虑。"
verdict:
  headline: "NodeAuth BYOS 把「私有自建网页版」和「断网离线手机缓存」结合在了一起。"
  summary: "很多自建 2FA 方案存在两个隐患：一是自建域名挂了就拿不到验证码（可用性陷阱），二是把密码和 2FA 都塞进 Vaultwarden 导致被一锅端的安全风险。NodeAuth BYOS 让你在 Cloudflare Workers 或自家 Docker 运行独立 2FA 网页端，手机与扩展本地保留完整加密数据，还附带 9 种自动备份与脱离服务端运行的 decrypt_backup.js。"
  bestFor: "极客、开发者、HomeLab 玩家与注重数据主权的团队个人"
  highlights:
    - "支持 Cloudflare Workers + D1 $0 服务器费用（免费额度）部署，或单行 Docker 容器私有搭建"
    - "破解自建可用性陷阱：手机端自带本地离线缓存，就算服务端断网或域名过期照样秒出验证码"
    - "BYOS 网页端支持通行密钥 (Passkey)、防窥模式、可打印 HTML 纸质备份与 9 种自动加密备份"
    - "附带开源离线工具 decrypt_backup.js，即使服务端彻底损毁也能在本地 Node.js 还原全部密钥"
comparison:
  title: "主流自建 2FA 方案架构对比"
  columns:
    - "NodeAuth BYOS"
    - "Vaultwarden (自建密码库内置)"
    - "2FAuth (自建 Web 版)"
  rows:
    - feature: "服务器宕机后能否获取验证码"
      values:
        - "能（手机与扩展均有本地离线缓存）"
        - "需提前缓存且依赖客户端同步"
        - "依赖 Web 服务端在线"
    - feature: "与密码库隔离（避免一锅端）"
      values:
        - "是（专注 2FA，与密码库完全分开存放）"
        - "否（密码与 TOTP 同库，主密码泄露即全失）"
        - "是"
    - feature: "服务器费用与部署方式"
      values:
        - "原生支持 Cloudflare Workers + D1（$0 服务器费用）"
        - "需购买 VPS 或常开 NAS"
        - "需 PHP/Docker 主机"
    - feature: "官方原生 iOS / 安卓 App 与扩展"
      values:
        - "原生 iOS / Android APK + Chrome/Edge/Firefox 扩展"
        - "依赖 Bitwarden 客户端"
        - "无原生手机 App（PWA）"
    - feature: "脱离服务端的离线防丢恢复"
      values:
        - "9 种自动备份 + 离线 decrypt_backup.js + 可打印 HTML 纸质备份"
        - "常规数据库/JSON 导出"
        - "后台 JSON 导出"
faqs:
  - q: "部署 Cloudflare Workers 版 BYOS 需要买 VPS 或花钱吗？"
    a: "不需要额外买服务器。Cloudflare Workers 与 D1 数据库的免费额度对个人 2FA 读写完全够用（$0 服务器费用），你只需准备一个域名（或 Workers 默认路由）；手机端激活自定义 BYOS 节点同步需要通用 Pro 授权（$9.99 终身买断，支持 5 台设备 + 1 个自建节点，30 天可换绑一次）。"
  - q: "如果自建的 Cloudflare 节点或 Docker 挂了，我会不会永远登录不了账号？"
    a: "不会。首先，NodeAuth Always Free 手机 App（免注册、无广告、0 Exodus 追踪器、App Store「Data Not Collected」）始终在本机保留完整加密数据，断网也可正常显示验证码；其次，BYOS 支持 Email、Telegram、GitHub、S3 等 9 种自动加密备份方式，配合仓库中的 scripts/decrypt_backup.js 即可在任何电脑离线解密备份文件。"
  - q: "个人网盘同步（WebDAV/S3）和自建 BYOS 该怎么选？"
    a: "不想维护域名与服务端、只想手机与浏览器同步，直接用 WebDAV（坚果云/群晖）或 S3/R2 即可；如果需要独立的网页端后台（在网吧/他人电脑临时查码或打印 HTML 纸质备份）与多方式自动推送备份，推荐部署 BYOS。"
relatedPaths:
  - "/cn/use-cases/webdav-nas-cloud-sync/"
  - "/cn/use-cases/web-authenticator/"
  - "/cn/use-cases/developer-2fa/"
---

在开源社区和 NAS 玩家圈里，“自建 2FA 验证器”一直有两个绕不开的争议：

1. **「把鸡蛋放在一个篮子里」的风险**：很多人直接在群晖 Docker 里跑 Vaultwarden 顺便存 TOTP，但一旦主密码泄露或容器配置失误，密码和二步验证就同时沦陷了。
2. **「自建可用性陷阱」**：如果自建服务部署在自家宽带或小厂 VPS 上，哪天域名到期、FRP 穿透断开或 Cloudflare 路由异常，而你刚好需要验证码登录服务器或邮箱，就会陷入彻底锁死的死循环。

**NodeAuth BYOS（Bring Your Own Server）** 就是围绕解决这两个工程问题设计的：把 2FA 单独拆出来私有部署，同时让手机客户端和离线恢复机制永远能兜底。

## NodeAuth BYOS 的 4 个硬核设计

### 1. Cloudflare Workers + D1（$0 服务器费用），或单容器 Docker 部署
开源服务端仓库 `nodeauth/nodeauth-byos` 同时支持两种形态：
- **Cloudflare 免费额度托管**：直接部署到 **Cloudflare Workers + D1**，个人使用可 `$0` 服务器费用稳定运行，免去维护 Linux 系统补丁和数据库备份的精力。
- **Docker 模式**：在自家 NAS、Ubuntu VPS 或内网服务器通过一条 `docker run` 命令拉起私有节点。

### 2. 断网、服务端挂掉都不影响本地出码
NodeAuth 手机 App（Always Free 基础本地存储永久免费，**0 Exodus 追踪器**，App Store **「Data Not Collected」**）自带完整的本地加密数据。即便你的 BYOS 服务端临时维护、VPS 欠费或处于飞行模式，打开手机端依然可以实时获取所有 TOTP、HOTP、Steam `.maFile` 和暴雪安全令动态码。

### 3. BYOS 专属网页版、9 种自动备份与可打印纸质备份
相比单纯的云盘文件同步，BYOS 服务端额外提供了一套完整的网页端能力：
- 支持 **通行密钥 (Passkey)（硬件/面容免密解锁网页）** 与 **防窥模式（自动模糊隐藏）**；
- 支持导出 **可打印 HTML 纸质备份**（带离线二维码与还原明文，适合打印锁进物理保险箱）；
- 内置 **9 种自动加密备份方式**（支持 Email、Telegram Bot、GitHub 私有仓库、S3 等定时推送加密快照）。

### 4. 脱离服务端的离线解密脚本 `decrypt_backup.js`
即使极端情况下你删掉了服务端、也换了新设备，只要手里还留有 BYOS 备份导出的加密 `.json` 快照，就可以直接运行开源仓库自带的 [`scripts/decrypt_backup.js`](https://github.com/nodeauth/nodeauth-byos/blob/main/scripts/decrypt_backup.js) 在本地 Node.js 环境无网络还原出全部原始密钥。

## 快速上手步骤

1. **体验 BYOS 网页版**：先打开 [demo.nodeauth.io](https://demo.nodeauth.io) 在在线试用体验站查看 BYOS 网页端的布局、防窥模式与导出能力。
2. **部署私有节点**：访问 [BYOS 部署辅助工具](https://tools.nodeauth.io) 或阅读 [NodeAuth 中文官方文档](https://wiki.nodeauth.io/cn/)，按指引生成环境变量并部署到 Cloudflare Workers 或 Docker。
3. **手机端绑定私有节点**：在 NodeAuth 手机端（通用 Pro 授权支持 5 台设备 + 1 个自建节点）进入 **「数据 -> 私有节点模式」**，扫码或输入你的节点域名与同步密码即可启用双向加密同步。
