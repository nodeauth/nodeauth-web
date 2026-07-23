---
title: "TOTP vs. HOTP vs. Steam Guard: How 2FA One-Time Password Algorithms Actually Work"
seoTitle: "TOTP vs HOTP (RFC 6238 vs RFC 4226 Explained Clearly) | NodeAuth"
description: "Learn how TOTP (RFC 6238), HOTP (RFC 4226), Steam's 5-char Base26 alphabet & Battle.net 8-digit tokens work—and why NodeAuth runs all four offline."
section: "blog"
slug: "totp-vs-hotp"
cnPath: "/cn/blog/totp-vs-hotp/"
primaryKeyword: "totp vs hotp"
secondaryKeywords:
  - "rfc6238"
  - "totp algorithm"
  - "time based one time password"
  - "hotp vs totp"
  - "authenticator meaning"
pubDate: 2026-12-05
updatedDate: 2026-12-05
ctaVariant: "download-mobile"
verdict:
  headline: "TOTP uses synchronized 30-second time windows (RFC 6238), while HOTP increments an event counter (RFC 4226). NodeAuth implements standard TOTP, HOTP, Steam Guard & Battle.net locally."
  summary: "Most web logins use 6-digit HMAC-SHA1 TOTP ticking every 30 seconds. Hardware tokens, legacy servers, and gaming platforms add HOTP counters, SHA-256/512, 8-digit outputs, or Steam's custom 5-char Base26 mapping—which is why standard phone apps break on advanced migrations."
  bestFor: "Developers, security learners & anyone debugging OTP clock drift or custom token formats"
  highlights:
    - "TOTP (RFC 6238): HMAC(secret, floor(unix_time / 30)) -> deterministic 30s expiration, minimal server state"
    - "HOTP (RFC 4226): HMAC(secret, counter) -> increments only when triggered, ideal for physical clickers & desync recovery"
    - "Extended dialects: SHA-1/SHA-256/SHA-512, 6–8 digits, Steam 5-char Base26 (.maFile), Battle.net 8-digit restore"
    - "Always-Free offline Mobile App (no ads, 0 Exodus trackers) + Pro Extension & BYOS compute every dialect locally"
comparison:
  title: "Technical Breakdown: HOTP vs. TOTP vs. Gaming Dialects"
  columns:
    - "TOTP (RFC 6238)"
    - "HOTP (RFC 4226)"
    - "Steam Guard (.maFile)"
  rows:
    - feature: "Moving Factor (Input)"
      values:
        - "Current Unix timestamp ÷ 30s step"
        - "Monotonic integer counter (+1 per attempt)"
        - "Unix timestamp ÷ 30s step"
    - feature: "Output Format"
      values:
        - "6 or 8 decimal digits"
        - "6 or 8 decimal digits"
        - "5 alphanumeric chars (Base26 custom set)"
    - feature: "Clock Drift Sensitivity"
      values:
        - "Yes (±30s tolerance typical)"
        - "No clock needed (resync window handles unused clicks)"
        - "Yes (Steam time sync sensitive)"
    - feature: "Native Support in NodeAuth"
      values:
        - "Yes (SHA-1/256/512, custom period/digits)"
        - "Yes (local counter sync)"
        - "Yes (direct .maFile JSON import)"
faqs:
  - q: "Why did my authenticator code say 'invalid' even though I typed all 6 digits correctly?"
    a: "For TOTP (RFC 6238), the most common culprit is device clock drift: if your phone or PC clock lags or leads real UTC time by more than 30–60 seconds, the HMAC step index disagrees with the verification server. Turn on automatic network time (NTP) on your device."
  - q: "Why do most modern websites prefer TOTP over HOTP?"
    a: "TOTP codes expire automatically after 30 seconds (limiting interception windows) and don't suffer counter desynchronization when a user views a code without submitting it or restores a backup across two devices."
  - q: "Does NodeAuth support non-standard TOTP periods or Steam/Battle.net dialects?"
    a: "Yes. NodeAuth's Always-Free Mobile App (plus Pro Browser Extensions and BYOS Web Vault) natively computes RFC 6238 TOTP (SHA-1/256/512, 6–8 digits, custom periods), RFC 4226 HOTP counters, Steam Guard 5-char Base26 (.maFile), and Battle.net 8-digit tokens offline."
relatedPaths:
  - "/guides/import-steam-mafile/"
  - "/use-cases/battlenet-authenticator/"
  - "/use-cases/offline-open-source-2fa/"
---

Every authenticator app displays a short string of characters—yet behind that simplicity sit two standardized IETF specifications (**HOTP** and **TOTP**) plus platform dialects like **Steam Guard** and **Battle.net**.

## 1. HOTP (`RFC 4226`): Event-Driven Counters
Introduced first, **HMAC-Based One-Time Password (`HOTP`)** computes a hash over a shared cryptographic key and an incrementing **64-bit integer counter**:

`HOTP(K, C) = Truncate(HMAC-SHA-1(K, C)) mod 10^d`

- **Strength**: Needs no real-time clock—making it natural for stateless hardware key fobs with a physical button.
- **Weakness**: If you tap the button accidentally 20 times—or restore an old vault snapshot onto a second phone—your client counter falls out of sync with the server counter, and old codes remain valid indefinitely until used.

## 2. TOTP (`RFC 6238`): Time-Synchronized Windows
**Time-Based One-Time Password (`TOTP`)** replaces the event counter `C` with the current Unix timestamp divided by a step interval `X` (typically `30` seconds):

`T = floor((CurrentUnixTime - T0) / X)`

- **Strength**: Multi-device sync works cleanly across your phone and [Browser Extension](/use-cases/browser-extension/) without bumping shared server counters, and stolen codes expire automatically within 30–60 seconds.
- **Gotcha**: Device system time must stay synced via NTP; large clock skew breaks code verification.

## 3. Custom Dialects: Steam Guard & Battle.net
Not every service renders base-10 digits:
- **Steam Guard (`.maFile`)** runs standard 30-second HMAC-SHA1, then performs modulo indexing across Steam's **26-character custom alphabet** (`23456789BCDFGHJKMNPQRTVWXY`) to emit 5 characters. That's why scanning or [importing Steam `.maFile`](/guides/import-steam-mafile/) fails in generic apps like Google Authenticator or 2FAS.
- **Battle.net** binds an 8-digit TOTP output paired with serial/restore keys ([see Battle.net recovery details](/use-cases/battlenet-authenticator/)).

## 4. Using All Four Formats Offline in NodeAuth
NodeAuth supports **TOTP (`SHA-1/256/512`), HOTP, Steam Guard `.maFile`, and Battle.net** locally offline in the [Always-Free Mobile App](/use-cases/offline-open-source-2fa/) (`no ads, 0 Exodus trackers, App Store Data Not Collected`), as well as across Pro Extensions and [Serverless BYOS](/use-cases/self-hosted-2fa/) (`Pro license`: `$9.99` Lifetime for up to 5 devices + 1 BYOS server).
