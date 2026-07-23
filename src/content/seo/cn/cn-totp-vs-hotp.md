---
title: "TOTP 与 HOTP 原理详解：双因素动态验证码是如何生成的？（RFC 6238 科普）"
seoTitle: "TOTP 与 HOTP 原理详解：RFC 6238 双因素动态码科普 | NodeAuth"
description: "同样是 6 位动态验证码，TOTP（基于时间）和 HOTP（基于计数）有什么区别？一文看懂 HMAC-SHA1、30 秒时间步长以及 Steam 5 位字符与暴雪 8 位安全令的变体原理。"
section: "blog"
lang: "cn"
enPath: "/blog/totp-vs-hotp/"
primaryKeyword: "totp"
secondaryKeywords:
  - "hotp"
  - "totp 原理"
  - "2fa 原理"
  - "totp 验证器"
pubDate: 2026-12-06
updatedDate: 2026-12-06
ctaVariant: "download-mobile"
ctaTitle: "同时支持标准 TOTP、HOTP、Steam 5 位码与暴雪 8 位安全令的离线验证器。"
ctaDesc: "NodeAuth Always Free 手机端（0 Exodus 追踪器、App Store「Data Not Collected」）免注册本地离线计算全系动态令牌，随时导出开放格式。"
verdict:
  headline: "TOTP 用当前时间戳做一次性因子（30 秒刷新）；HOTP 用递增计数器做一次性因子（点击刷新）。"
  summary: "双因素认证（2FA）不需要验证器一直连网才能出码，核心原因在于服务端和你的手机在扫码绑定那一刻共享了同一个高熵密钥（Secret）。之后无论手机处于飞行模式还是地下室，只要本地芯片按 RFC 6238（TOTP）或 RFC 4226（HOTP）算法把 Secret 与时间或计数揉进 HMAC 哈希里截断出 6 位数字，就能和服务器对上号。"
  bestFor: "想搞懂 2FA 为什么断网也能出码、以及 TOTP / HOTP / Steam / 暴雪区别的技术读者"
  highlights:
    - "TOTP（RFC 6238）：最常见，通常每 30 秒基于当前 Unix 时间步长更新一次动态码"
    - "HOTP（RFC 4226）：每生成一次计数器 +1，无时间过期压力，适合硬件按钮与特殊老系统"
    - "Steam Guard & Battle.net：基于同一套加密算法衍生的游戏专用字符表（5 位）与 8 位序列号变体"
    - "NodeAuth Always Free 手机端（0 Exodus 追踪器、App Store「Data Not Collected」）离线本地计算以上全部协议"
comparison:
  title: "TOTP vs HOTP vs 游戏专属令牌协议对比"
  columns:
    - "协议标准"
    - "动态变化因子"
    - "是否依赖系统时钟"
    - "典型代表场景"
  rows:
    - feature: "TOTP (RFC 6238)"
      values:
        - "基于时间的一次性密码"
        - "当前 Unix 时间 / 30 秒步长"
        - "是（设备时间偏差过大将验证失败）"
        - "GitHub、Google、Cloudflare、交易所"
    - feature: "HOTP (RFC 4226)"
      values:
        - "基于计数的一次性密码"
        - "双方同步递增的整数 Counter"
        - "否（无倒计时）"
        - "老式硬件按钮令牌、部分网银与工控接口"
    - feature: "Steam Guard 变体"
      values:
        - "时间步长 + 26 字符表映射"
        - "30 秒时间步长"
        - "是"
        - "Steam 5 位字母数字动态码（.maFile）"
    - feature: "Battle.net (暴雪安全令)"
      values:
        - "序列号 + 8 位十进制截断"
        - "30 秒时间步长"
        - "是"
        - "暴雪战网 8 位数字安全令"
faqs:
  - q: "为什么把手机开启飞行模式彻底断网，2FA 验证器照样能生成正确的验证码？"
    a: "因为 TOTP 算法不需要每次都向网站服务器发请求！扫码绑定时，网站已经把那串 Base32 格式的共享密钥（Secret）写进了你的验证器里；之后只要手机本地时钟准确，按照 RFC 6238 公式用 HMAC-SHA1/256/512 计算当前 30 秒时间片对应的摘要，就能在完全断网下算出与服务器一模一样的 6 位数。"
  - q: "为什么有时候验证码明明没填错，网站却一直提示无效？"
    a: "90% 以上是手机或电脑系统时钟不准导致的。TOTP 依赖 30 秒时间切片，一旦设备时间比标准网络时间慢或快超过 60 秒，算出来的动态码就会落到上一个或下一个时间窗口之外。只要把系统「自动设置时间（NTP 校准）」打开即可立即恢复。"
  - q: "怎么安全查看或导出自己正在用的 TOTP 底层密钥？"
    a: "不要使用公共网页解码器。直接把已有验证器迁入免注册、0 Exodus 追踪器的 NodeAuth Always Free 手机端，即可随时免费导出标准 otpauth:// 链接文本或加密 JSON / .2fas 备份。"
relatedPaths:
  - "/cn/guides/import-steam-mafile/"
  - "/cn/use-cases/battlenet-authenticator/"
  - "/cn/use-cases/offline-account-free-2fa/"
---

几乎所有主流网站的双因素认证（2FA）都会给你展示一张二维码，用手机验证器扫一下，之后每 30 秒就会跳出一串 6 位数字。即使手机完全断网开飞行模式，这串数字依然能准确通过网站校验——这背后的核心就是 **HOTP（RFC 4226）** 与 **TOTP（RFC 6238）** 两大开放标准。

## 1. HOTP（基于计数器的一次性密码 · RFC 4226）

HOTP（HMAC-Based One-Time Password）诞生更早，核心公式非常直观：
1. 绑定时服务端与客户端共享同一份密钥 `K`。
2. 每次需要验证码时，双方将各自的整数计数器 `C` 传入 `HMAC-SHA1(K, C)` 计算出 160 位哈希值，再通过动态截断（Dynamic Truncation）取出 6 位或 8 位十进制数字。
3. 验证通过后，双方的计数器同步 `C + 1`。

HOTP 的优点是不依赖设备时钟，但缺点是一旦你在客户端多按了几次刷新按钮而没去服务端验证，双方计数器就会错位。

## 2. TOTP（基于时间的一次性密码 · RFC 6238）

为了解决计数器同步错位，**TOTP（Time-Based One-Time Password）** 把 HOTP 里的计数器 `C` 替换成了 **当前 Unix 时间戳除以刷新周期（通常是 30 秒）** 的整数商：

`C = floor(当前 Unix 秒数 / 30)`

因为全世界的服务器和智能手机都通过 NTP 保持接近一致的时间，所以双方即使完全不联网通信，在同一个 30 秒时间片内也能各自独立算出完全一致的 6 位密码。只要你在手机系统设置中保持「自动同步时间」，TOTP 就几乎不会失步。

## 3. Steam Guard 与暴雪战网安全令的特殊变体

虽然大多数网站都遵循标准 6 位数字 TOTP，但两大游戏平台做了自己的协议衍生：
- **Steam Guard（`.maFile`）**：底层依然是 30 秒时间片 + HMAC-SHA1，但在最后截断输出时没有取 6 位纯数字，而是映射到一套自定义 **26 字符表（数字+大写字母，避开易混淆字符）** 生成 **5 位动态码**。
- **暴雪战网安全令（Battle.net）**：输出为 **8 位数字动态码**，并配套序列号（Serial）与还原码（Restore Code）用于通行证还原。

这正是谷歌、微软或 2FAS 等通用软件读不了游戏令牌的原因。而 **NodeAuth** 在 Always Free 永久免费手机端（免注册、无广告、**0 Exodus 追踪器**、App Store **「Data Not Collected」**）原生内置了标准 **TOTP / HOTP（支持自定义算法、位数与周期）**、**Steam `.maFile` 直读** 与 **暴雪战网安全令**，让你在一个本地安全的验证器里搞定所有协议。
