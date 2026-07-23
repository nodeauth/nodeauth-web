---
title: "How to Transfer Google Authenticator to a New Phone (Without Losing Codes)"
seoTitle: "Transfer Google Authenticator to a New iPhone or Android Phone | NodeAuth"
description: "Upgrade to a new iPhone or Android without losing Google Authenticator codes—then add NodeAuth's 6 encrypted cloud backups & open exports."
section: "guides"
slug: "transfer-google-authenticator-new-phone"
cnPath: "/cn/guides/transfer-google-authenticator-new-phone/"
primaryKeyword: "transfer google authenticator to new phone"
secondaryKeywords:
  - "move google authenticator to new phone"
  - "transfer authenticator to new phone"
  - "moving google authenticator to new phone"
  - "google authenticator new phone"
pubDate: 2026-12-05
updatedDate: 2026-12-05
ctaVariant: "download-mobile"
verdict:
  headline: "Transfer via Google Authenticator's Export QR—then switch to Always-Free NodeAuth so you never repeat fragile phone-to-phone transfers again."
  summary: "Scanning multi-page QR codes works when both old and new phones turn on cleanly, yet fails catastrophically if an old phone breaks or gets wiped early. Moving into NodeAuth (no sign-up, no ads, 0 Exodus trackers) adds 9 free open exports (plus BYOS printable HTML sheets), encrypted personal cloud sync, and scheduled multi-cloud backups with version restore."
  bestFor: "iPhone and Android upgraders migrating Google Authenticator safely without future lockouts"
  highlights:
    - "100% lossless QR batch import from Google Authenticator into Always-Free NodeAuth Mobile (0 Exodus trackers)"
    - "Verify every code side-by-side on both phones before factory-resetting your old device"
    - "Back up freely to open targets (.2fas, Aegis, Bitwarden, JSON, CSV & BYOS printable HTML sheet)"
    - "Optional Pro ($9.99 Lifetime for up to 5 devices + 1 BYOS domain) adds cross-device cloud sync & desktop browser autofill"
comparison:
  title: "Phone Upgrade Experience: Google Authenticator vs. NodeAuth"
  columns:
    - "NodeAuth"
    - "Google Authenticator"
  rows:
    - feature: "If Old Phone Dies Suddenly"
      values:
        - "Restore cleanly from personal cloud drives, BYOS, or open JSON/.2fas/Aegis exports"
        - "Permanent lockout unless Google Cloud Sync was enabled"
    - feature: "Cross-Ecosystem Switch (iOS ↔ Android)"
      values:
        - "Sync via WebDAV, S3/R2, OneDrive, Google Drive, Dropbox, or BYOS"
        - "QR transfer or Google Account cloud sync"
    - feature: "Point-in-Time Version Rollback"
      values:
        - "Yes (scheduled multi-cloud backups & version restore)"
        - "No version history"
    - feature: "Desktop Browser Access During Upgrade"
      values:
        - "Standalone Chrome, Edge & Firefox extension keeps working independently"
        - "None"
faqs:
  - q: "Should I wipe my old phone right after transferring Google Authenticator?"
    a: "Never wipe your old device immediately. Open your new phone side-by-side and verify 2–3 active accounts (such as email, GitHub, or cloud consoles) generate identical 6-digit codes during the same 30-second window—and export an offline backup first."
  - q: "What if I want to switch from Android to iPhone (or iPhone to Android) cleanly?"
    a: "Import your Google Authenticator QR batches directly into Always-Free NodeAuth Mobile on the new phone. If you upgrade to Pro, encrypted sync via WebDAV, S3/R2, OneDrive, Google Drive, Dropbox, or BYOS bridges iOS and Android directly without OS lock-in."
  - q: "Can I move my codes without relying on Google Cloud Sync?"
    a: "Yes. NodeAuth runs Always Free offline locally (no ads, 0 Exodus trackers, App Store Data Not Collected), or encrypts multi-cloud encrypted backups client-side into storage you control (including Nextcloud WebDAV, Synology, Cloudflare R2, OneDrive, or BYOS)."
relatedPaths:
  - "/guides/export-google-authenticator/"
  - "/guides/backup-and-recover-2fa-codes/"
  - "/alternatives/google-authenticator/"
---

Every new iPhone or Android launch triggers panic for millions of people: **forgetting to move Google Authenticator before wiping or trading in an old phone.** Because Google Authenticator historically treated phones as single-device islands—and now nudges users into binding secrets to their Google Account—upgrading devices still causes avoidable lockouts.

## Method A: Standard Phone-to-Phone Transfer (Before Wiping Your Old Phone)

1. **On your old phone**: Open Google Authenticator → tap **≡ Menu → Transfer accounts → Export accounts** → authenticate via Face ID/fingerprint → select all accounts (`<= 10` per QR frame).
2. **On your new phone**: Download **NodeAuth** on [iOS](https://apps.apple.com/app/id6820337516) or [Android](https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth) (**Always Free**, **no sign-up**, **no ads**, **`0` Exodus trackers**) → open **Data → Import → Google Authenticator QR** → scan every QR code shown on the old phone.
3. **Verify side-by-side**: Wait for one 30-second countdown tick and confirm codes match 1:1 on both screens before trading in or wiping your old phone.

## Method B: Make This the Last Fragile Transfer You Ever Do

Once your accounts sit safely inside NodeAuth:
- **Free Offline Cold Backups**: Export **`.2fas`**, **Aegis `.json`**, **encrypted/plaintext `.json`**, or a BYOS **printable HTML backup** ([full 3-2-1 backup guide](/guides/backup-and-recover-2fa-codes/)).
- **Automated Personal Cloud Sync (`Pro`)**: Pair **WebDAV, S3/R2, OneDrive, Google Drive, Dropbox**, or **iCloud** *(iCloud stays Apple-only, while the other 5 drives and BYOS bridge iOS ↔ Android ↔ PC)* so upgrading your next phone takes zero manual QR juggling.
- **Desktop Browser Backup**: Link [Chrome, Edge, or Firefox](/use-cases/browser-extension/) under a **Pro license (`$9.99` Lifetime for up to 5 devices + 1 BYOS server, `20% off` with `EARLYBIRD20`)** so even a lost or dead phone won't halt desktop logins.
