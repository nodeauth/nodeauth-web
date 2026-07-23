---
title: "How to Export Google Authenticator (QR Batch Limits, Plaintext Extraction & Open Backups)"
seoTitle: "Export Google Authenticator Codes & Convert to Open JSON/2FAS/CSV | NodeAuth"
description: "Google Authenticator only exports batched migration QRs with no JSON or PDF files. Decode batches locally in NodeAuth and export to 10 open formats."
section: "guides"
slug: "export-google-authenticator"
cnPath: "/cn/guides/export-google-authenticator/"
primaryKeyword: "export google authenticator"
secondaryKeywords:
  - "google authenticator qr code export"
  - "export google authenticator to another app"
  - "google authenticator backup file"
  - "otpauth migration export"
pubDate: 2026-12-05
updatedDate: 2026-12-05
ctaVariant: "download-mobile"
verdict:
  headline: "Google Authenticator won't give you a real backup file—import its QR batches into Always-Free NodeAuth Mobile for 9 open export formats."
  summary: "Google Authenticator restricts exports to multi-part otpauth-migration:// QR codes with zero file download, no printable paper backup, and no WebDAV/S3 backups. NodeAuth parses GA migration batches locally on your phone for free (no ads, 0 Exodus trackers) and exports anytime to .2fas, Aegis JSON, Bitwarden, CSV, printable HTML backups, and encrypted JSON."
  bestFor: "Anyone backing up Google Authenticator before switching phones, migrating apps, or creating cold storage"
  highlights:
    - "Always-Free local parsing of multi-account Google Authenticator migration QR codes (no sign-up, 0 cloud uploads)"
    - "Re-export anytime for free to 10 formats: .2fas, Aegis JSON, Bitwarden, Proton Auth, GA QR, CSV, and printable HTML sheet"
    - "Includes free plaintext/encrypted JSON, .2fas, Aegis, Bitwarden & CSV exports plus BYOS printable HTML sheets"
    - "Zero ads, zero tracking (0 Exodus trackers & App Store Data Not Collected) — optional Pro adds cross-device cloud sync & PC autofill"
comparison:
  title: "Backup & Export Capabilities: Google Authenticator vs. NodeAuth"
  columns:
    - "NodeAuth"
    - "Google Authenticator"
  rows:
    - feature: "Import Google Migration QR Batches"
      values:
        - "Yes (native local Protobuf parser)"
        - "Native export/import only between phones"
    - feature: "Export to Standard JSON / .2fas / Aegis"
      values:
        - "Yes — Always Free (.2fas, Aegis .json, Bitwarden, Proton Auth)"
        - "No file export"
    - feature: "Printable Paper / HTML Cold Backup"
      values:
        - "Yes — Printable HTML backup (save as PDF via BYOS Web)"
        - "None"
    - feature: "Standard Plaintext JSON & OTPAuth URI Export"
      values:
        - "Yes — Plaintext JSON, otpauth:// .txt & CSV"
        - "No (depends on GA QR screens)"
    - feature: "Scheduled Personal Cloud Snapshots"
      values:
        - "6 clouds (S3/R2, WebDAV, OneDrive, Drive, Dropbox, iCloud) + BYOS"
        - "Tied solely to Google Account cloud sync"
faqs:
  - q: "Why does Google Authenticator split my export into multiple QR codes?"
    a: "Google Authenticator packs secrets into binary Protobuf payloads under otpauth-migration://offline?data=.... To keep QR code density scannable by phone cameras, Google splits large vaults into chunks of roughly 10 accounts per QR code."
  - q: "Can I export Google Authenticator directly to a JSON or CSV file for cold storage?"
    a: "Google Authenticator has no file export option. Importing your GA migration QR codes into Always-Free NodeAuth Mobile (iOS & Android, 0 Exodus trackers) decodes those batches locally and immediately exports to encrypted/unencrypted JSON, .2fas, Aegis, Bitwarden, CSV, or BYOS printable HTML backups."
  - q: "Is uploading Google Authenticator secrets safe?"
    a: "With NodeAuth, nothing is uploaded during local import or export—QR decoding happens strictly on your device. Cloud sync (WebDAV, S3/R2, OneDrive, Drive, Dropbox, iCloud, or BYOS) is optional under Pro and always client-side encrypted."
relatedPaths:
  - "/guides/google-authenticator-pc/"
  - "/alternatives/authy/"
  - "/compare/nodeauth-vs-ente-auth-2fas/"
---

Trying to create an offline backup of **Google Authenticator** feels surprisingly restrictive: you cannot download a `.json` file, export a `.csv`, sync to your NAS via WebDAV, or print a cold-storage emergency sheet. Google only flashes **`otpauth-migration://` QR batches** from one phone camera to another—or binds recovery to Google Account cloud sync.

## How Google Authenticator Exports Actually Work (And Where They Fail)

When you tap **Transfer accounts → Export accounts** inside Google Authenticator:
- Your accounts serialize into a Google Protobuf payload (`otpauth-migration://offline?data=...`).
- Google splits vaults larger than ~10 entries into **multiple consecutive QR codes**—miss one frame before wiping an old phone, and those accounts are lost.
- Most desktop apps and password managers don't parse multi-frame `otpauth-migration://` payloads cleanly.

## How to Decode & Back Up Google Authenticator Into Open Formats (Always Free)

Take back full ownership of your Google Authenticator tokens in two minutes using **NodeAuth Mobile** (**Always Free**, **no sign-up**, **no ads**, **`0` Exodus trackers** on [iOS](https://apps.apple.com/app/id6820337516) and [Android](https://play.google.com/store/apps/details?id=com.nextmatrix.nodeauth)):

### Step 1: Generate Your Export QR Batch in Google Authenticator
Open **Google Authenticator → Menu (≡) → Transfer accounts → Export accounts**, select all entries, and keep the screen open (or temporarily save screenshots on a secure device if migrating on one phone—delete screenshots right after).

### Step 2: Import Locally Inside NodeAuth
Open NodeAuth Mobile → **Data → Import → Google Authenticator QR**. Scan each QR frame sequentially. NodeAuth's local parser extracts every account label, issuer, algorithm, digit length, and secret with **zero network calls**.

### Step 3: Export to Any Open Backup Format You Want
NodeAuth keeps all exports **Always Free** with zero paywalls. From **Data → Export**, generate any of **10 open targets**:
- **App migration**: **`.2fas`**, **Aegis `.json`**, **Bitwarden**, **Proton Auth**, or standard **GA QR batches**
- **Cold paper backup (BYOS Web)**: **Printable HTML Backup** (with plaintext secrets & scannable QRs; print or save as PDF)
- **Portable Plaintext & Standard Exports**: Save an offline **plaintext `.json`**, **`otpauth://` `.txt`**, or **`.2fas` / Aegis `.json`** export in your encrypted USB vault so your seeds remain readable decades from now without relying on any single app.

## Ready to Use Those Codes on Your PC Too?

Follow our companion walkthrough on [using Google Authenticator accounts safely on PC](/guides/google-authenticator-pc/)—or unlock [Chrome/Edge/Firefox autofill](/use-cases/browser-extension/) and **personal cloud snapshots** (`WebDAV`, `S3/R2`, `OneDrive`, `Google Drive`, `Dropbox`, `iCloud` *(iCloud is mobile-only)*) with **`$9.99` Lifetime Pro license (up to 5 devices + 1 BYOS server; `EARLYBIRD20` for 20% off)**.
