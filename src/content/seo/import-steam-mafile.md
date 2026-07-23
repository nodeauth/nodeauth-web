---
title: "How to Import Steam .maFile 2FA Safely Without Triggering a Trade Hold"
seoTitle: "Import Steam .maFile 2FA Guide (No Trade Hold, Mobile + Browser) | NodeAuth"
description: "Migrate Steam .maFile from SDA or WinAuth into NodeAuth cleanly. Preserve shared_secret, unlock iOS/Android & browser autofill, and avoid 15-day holds."
section: "guides"
slug: "import-steam-mafile"
cnPath: "/cn/guides/import-steam-mafile/"
primaryKeyword: "steam mafile 2fa"
secondaryKeywords:
  - "import steam mafile"
  - "steam guard mafile mobile"
  - "sda mafile alternative"
pubDate: 2026-12-05
updatedDate: 2026-12-05
ctaVariant: "download-mobile"
ctaTitle: "Import Steam .maFile Locally — Zero Trade Holds, Always Free."
ctaDesc: "Keep your existing shared_secret and identity_secret intact on iOS & Android with no ads and zero tracking (0 Exodus trackers), export freely anytime, and add optional desktop browser autofill for Steam logins."
verdict:
  headline: "NodeAuth imports Steam .maFile directly and syncs your Steam Guard codes across mobile and desktop browsers."
  summary: "Instead of stripping your existing Steam Guard authenticator (which triggers a 15-day Steam Market and trade cooldown), importing the .maFile into Always-Free NodeAuth Mobile (no ads, 0 Exodus trackers) keeps your cryptographic seeds intact across iOS, Android, and Pro browser extensions."
  bestFor: "Steam Desktop Authenticator (SDA) & WinAuth users moving to mobile + browser sync"
  highlights:
    - "100% native .maFile JSON parsing on Always-Free Mobile & BYOS Web—preserves shared_secret, identity_secret, and Steam's 5-char Base26 format"
    - "Zero re-pairing needed: keeps your existing Steam Guard session unbroken with no 15-day trade hold"
    - "Always Free locally (no sign-up, no ads, 0 Exodus trackers, App Store Data Not Collected)"
    - "Optional Pro ($9.99 Lifetime) adds Chrome/Edge/Firefox autofill & 6 personal cloud snapshot backups"
comparison:
  title: "Authenticators Supporting Steam .maFile Import"
  columns:
    - "NodeAuth"
    - "2FAS"
    - "Google Authenticator"
    - "Ente Auth"
  rows:
    - feature: "Direct .maFile JSON Import"
      values:
        - "Yes (native local parser)"
        - "No"
        - "No"
        - "No"
    - feature: "Steam 5-Char Alphanumeric TOTP"
      values:
        - "Native (exact Steam custom alphabet)"
        - "Manual URI hacks only"
        - "Standard 6-digit only (incompatible)"
        - "Manual URI parameter required"
    - feature: "Mobile + Browser Extension Autofill"
      values:
        - "Always-Free Mobile + Pro Chrome, Edge, Firefox inline fill"
        - "Mobile + phone-gated extension"
        - "Mobile only (no extension)"
        - "Mobile + desktop app only"
    - feature: "Zero-Knowledge Cloud Snapshot"
      values:
        - "6 clouds (S3/R2, WebDAV, OneDrive, Drive, Dropbox, iCloud) + BYOS"
        - "iCloud / Google Drive OS-locked"
        - "Google Account tied"
        - "Ente cloud account required"
faqs:
  - q: "Does importing a .maFile into NodeAuth trigger Steam's 7-day or 15-day trade cooldown?"
    a: "No. Steam trade holds happen when you disable or reset your Steam Mobile Authenticator on Steam's servers. Importing your existing .maFile into NodeAuth reuses the exact same shared_secret without modifying your Steam account security state."
  - q: "What fields inside a .maFile are actually used to generate Steam Guard codes?"
    a: "Steam Guard TOTP relies primarily on shared_secret (Base64-encoded HMAC-SHA1 key) plus account_name. NodeAuth preserves your metadata safely inside your zero-knowledge encrypted vault."
  - q: "Is my .maFile uploaded to NodeAuth servers in plaintext?"
    a: "Never. All .maFile imports run strictly locally on your Mobile App or BYOS Web client, and any optional Pro cloud backup (OneDrive, S3/R2, WebDAV, Google Drive, Dropbox, iCloud, or BYOS) is encrypted client-side before upload."
relatedPaths:
  - "/alternatives/winauth/"
  - "/compare/nodeauth-vs-ente-auth-2fas/"
  - "/use-cases/browser-extension/"
---

If you use Steam Desktop Authenticator (SDA) or [WinAuth](/alternatives/winauth/), your Steam Guard tokens live inside a `.maFile` JSON file. When you try moving onto a modern phone or sharing access safely with a desktop browser, almost every mainstream 2FA app—**Google Authenticator, Microsoft Authenticator, 2FAS, and Ente Auth**—breaks down on Steam:

- Standard RFC 6238 TOTP generates 6 decimal digits (`000000`–`999999`), whereas Steam Guard maps HMAC-SHA1 onto a **5-character alphanumeric alphabet** (`23456789BCDFGHJKMNPQRTVWXY`).
- Removing Steam Guard to re-pair a new phone triggers Steam's **15-day trade and Community Market hold**—a dealbreaker for active traders and multi-account users.

NodeAuth includes a **native Steam `.maFile` importer** inside its Always-Free Mobile App (`no sign-up, no ads, 0 Exodus trackers`) and BYOS Web Vault so you can migrate cleanly in under two minutes with zero cooldown.

## What You Need Before You Start

1. Locate your unencrypted `.maFile` (if it is currently encrypted inside SDA with a passkey, export or temporarily decrypt the `.maFile` JSON for migration, then securely delete any temporary plaintext copy afterward).
2. Install **NodeAuth Mobile** on [iOS](https://apps.apple.com/app/id6820337516) or [Android](https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth) (or open your private BYOS Web Vault). *(Note: the Browser Extension is kept lightweight and does not do bulk `.maFile` file imports directly—import on Mobile or BYOS Web first, and synced tokens populate your extension automatically under Pro.)*

## Step-by-Step: Importing Your `.maFile` into NodeAuth

### Step 1: Open the Importer in NodeAuth
Launch NodeAuth Mobile, unlock your vault, and go to **Data → Import → Steam (`.maFile`)**. Unlike generic QR scanners, the dedicated Steam importer reads standard SDA/WinAuth JSON structures directly.

### Step 2: Select Your `.maFile` File
Pick the `.maFile` exported from SDA or WinAuth. NodeAuth automatically extracts:
- `account_name` as the issuer/account label
- `shared_secret` configured automatically with Steam's custom 5-character TOTP algorithm (`steam://` / `otpauth://totp/...&encoder=steam`)
- Associated recovery metadata (`revocation_code`) so you keep your Steam reset key backed up

### Step 3: Verify Side-by-Side Before Removing Your Old App
Open NodeAuth and compare the 5-character code against WinAuth or SDA for 30 seconds. Both apps should show the exact same characters at the exact same tick—confirming your clock and `shared_secret` match 1:1.

### Step 4: Back Up Freely & Sync to Chrome, Edge, or Firefox
Once verified:
- **Free Cold Backups**: Export **`.2fas`**, **Aegis `.json`**, **encrypted/plaintext `.json`**, or a BYOS **printable HTML backup** for offline safekeeping.
- **Optional Pro Sync (`$9.99` Lifetime for up to 5 devices + 1 BYOS server, `20% off` with `EARLYBIRD20`)**: Turn on encrypted snapshots across **6 personal cloud drives** (`WebDAV`, `S3/R2`, `OneDrive`, `Google Drive`, `Dropbox`, `iCloud`) or connect [Cloudflare Workers BYOS](/use-cases/self-hosted-2fa/), and pair your standalone Chrome, Edge, or Firefox extension via one QR scan so Steam web logins take a single shield click. *(Extension sync uses WebDAV, S3/R2, OneDrive, Drive, Dropbox, or BYOS; iCloud sync is mobile-only.)*

## Leaving Zero Single Points of Failure

Never rely on one unbacked `.maFile` sitting on an aging C: drive. NodeAuth combines **Always-Free offline mobile speed**, **1-click desktop browser autofill**, **encrypted rollback snapshots**, and **free open exports** (`Aegis .json`, `.2fas`, Bitwarden, Proton Auth, GA QR, JSON, and CSV) so your Steam Guard keys stay portable forever.
