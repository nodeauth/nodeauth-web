---
title: "Steam .maFile 令牌导入教程：零交易冷却替代 SDA 与 WinAuth"
seoTitle: "Steam .maFile 导入教程：零冷却迁移 SDA 手机令牌 | NodeAuth"
description: "不想因为更换设备触发 15 天 Steam 市场交易冷却？使用 Always Free NodeAuth 本机原生直读 .maFile 文件，保留原密钥无损迁移，支持 iOS、Android APK 直装与网盘加密备份。"
section: "guides"
lang: "cn"
enPath: "/guides/import-steam-mafile/"
primaryKeyword: "steam mafile 导入"
secondaryKeywords:
  - "steam guard"
  - "steam 令牌"
  - "steam mafile"
  - "steam 手机令牌"
  - "steam 桌面验证器"
pubDate: 2026-12-06
updatedDate: 2026-12-06
ctaVariant: "download-mobile"
ctaTitle: "立刻把 Steam .maFile 迁入永久免费的 NodeAuth 手机端。"
ctaDesc: "Always Free 手机端（iOS / Google Play / 官方 Android APK 直装）免注册、无广告、0 Exodus 追踪器；本机离线解析 .maFile，无需解绑 Steam 令牌即可安全备份与多端管理。"
verdict:
  headline: "通过导入 .maFile 保留同一套 shared_secret，即可零交易冷却切换 Steam 令牌载体。"
  summary: "Steam 官方手机端和绝大多数通用 2FA 软件都不支持导入现有的 .maFile，如果先关闭手机令牌再重绑，就会立刻触发 15 天市场与报价限制。NodeAuth 在手机本地原生解析 .maFile，让 Steam Guard 密钥不断档，同时纳入加密备份体系。"
  bestFor: "持有 .maFile、希望从 SDA 或 WinAuth 迁移到手机与跨端备份的 Steam 玩家"
  highlights:
    - "本机原生直读 SDA / WinAuth / ASF 体系导出的 .maFile JSON 文件"
    - "密钥种子保持不变，无需在 Steam 官网解绑令牌，规避 15 天市场交易冷却"
    - "手机端 Always Free：免注册、无广告、0 Exodus 追踪器、App Store「Data Not Collected」"
    - "可选 Pro（$9.99 终身买断）直连坚果云/群晖 WebDAV、S3/R2 或 BYOS 保存加密快照"
comparison:
  title: "Steam 令牌迁移载体对比"
  columns:
    - "NodeAuth"
    - "Steam 官方 App"
    - "SDA / WinAuth (已停更)"
    - "谷歌 / 微软 / 2FAS"
  rows:
    - feature: "导入已有 .maFile"
      values:
        - "支持（本机离线直读）"
        - "不支持（换绑易触发冷却）"
        - "支持（仅限 PC 桌面端）"
        - "不支持"
    - feature: "规避 15 天交易冷却"
      values:
        - "是（沿用原 shared_secret）"
        - "重绑会触发 7–15 天冷却"
        - "是"
        - "无法导入"
    - feature: "跨 iOS / 安卓与个人网盘"
      values:
        - "iOS / Android APK + 6 大网盘 E2EE 快照"
        - "依赖 Steam 账号登录短信确认"
        - "仅限单台 Windows 电脑"
        - "无法管理 Steam 5 位字符令牌"
    - feature: "同时管理暴雪战网与日常 2FA"
      values:
        - "统一管理（TOTP / HOTP / Steam / 暴雪）"
        - "仅限 Steam"
        - "SDA 仅限 Steam"
        - "仅支持常规 6 位 TOTP"
faqs:
  - q: "NodeAuth 能生成 Steam 登录用的 5 位字母数字动态码吗？"
    a: "可以。NodeAuth 完整实现了 Steam Guard 专属 Base26 字符表与时间步长算法，导入 .maFile 后生成的 5 位验证码与 Steam 官方、SDA 及 WinAuth 完全同步。"
  - q: "我的 .maFile 文件会上传到 NodeAuth 服务器吗？"
    a: "不会。NodeAuth 是本地优先（Local-First）的免注册应用，.maFile 文件解析与密钥提取 100% 在手机本地完成。只有当你主动绑定 Pro 个人网盘或自建 BYOS 节点时，数据才会在本机端到端加密后上传到你自己的存储空间。"
  - q: "如果以后我还要把 Steam 令牌迁回 ASF 或其他工具，能再导出吗？"
    a: "可以。NodeAuth 免费版支持随时导出标准明文/加密 JSON 与多种开放格式，密钥始终掌握在你自己手里。"
relatedPaths:
  - "/cn/alternatives/winauth/"
  - "/cn/use-cases/battlenet-authenticator/"
  - "/cn/guides/backup-and-recover-2fa-codes/"
---

对于高频交易玩家或长期使用 **SDA（Steam Desktop Authenticator）**、**WinAuth** 的用户来说，`.maFile` 文件就是 Steam 账号最核心的安全资产。它里面不仅保存了用来生成 5 位动态验证码的 `shared_secret`，还包含 `identity_secret` 和救援码 `revocation_code`。

但随着 SDA 原仓库和 WinAuth 先后停止维护，很多玩家希望把 Steam 令牌安全迁移到手机上随时查看，却卡在两个难题上：

1. **不想触发 15 天冷却**：如果在 Steam 客户端里解除旧令牌、重新绑定手机 App，账号立刻进入交易和社区市场冷却期。
2. **通用验证器不支持**：谷歌验证器、微软验证器、Authy、2FAS 和 Ente Auth 都不支持读取 `.maFile`，只能看 6 位纯数字 TOTP，根本打不开 Steam 令牌。

使用 NodeAuth 可以直接跳过这两个坑：**在本机原生导入 `.maFile`**，保留原密钥不断档，同时把 Steam 令牌和日常账号、暴雪安全令放在同一个零追踪应用里统一备份。

## 导入前的核心安全准备

- **确认 `.maFile` 是否加密**：如果你在 SDA 里设置过 `Passkey` 加密，请先在 SDA 中输入密码解密导出未加密版 `.maFile`，或准备好对应的解密口令。
- **保留原始离线备份**：`.maFile` 里的 `revocation_code`（R 开头的救援码）是极端情况下找回 Steam 账号的关键凭证，迁移完成后仍建议将原文件保存在加密 U 盘或离线压缩包中。

## 4 步将 `.maFile` 无损导入 NodeAuth

1. **安装 NodeAuth 手机版**：iOS 用户在 App Store 搜索下载，国内安卓用户可直接安装官方 [NodeAuth.apk 直装包](https://release.nextmatrix.app/nodeauth/android/latest/NodeAuth.apk)（免注册、无广告、0 Exodus 追踪器，App Store 标注「未收集数据」）。
2. **传输 `.maFile` 到手机**：通过隔空投送、本地局域网或加密文件管理器将 `.maFile` 传至手机（切勿通过公开聊天窗口明文转发）。
3. **本机直读导入**：打开 NodeAuth 底部「数据 -> 导入数据」，选择 **Steam `.maFile`**，选中目标文件即可在本机秒级解析。
4. **核对动态码与备份**：返回首页「账号」列表，核对生成的 5 位字符动态码与原 SDA / WinAuth 显示一致即可。接着强烈建议执行一次导出备份，或开启 Pro（`\$9.99` 终身买断）接入群晖/坚果云 WebDAV、S3/R2 或 iCloud 多云盘定时备份。

> **关于交易报价确认的边界说明**：NodeAuth 专注于高安全性、免注册的 **Steam Guard 动态码生成与密钥加密备份**，确保你的 `shared_secret` 永不丢失且不被旧桌面软件拖累；若需要自动批量处理 Steam 市场/交易报价确认，可配合本地 ASF 等自动化工具并妥善隔离权限。
