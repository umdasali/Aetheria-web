export type Block =
  | { p: string }
  | { ul: string[] }
  | { table: { head: [string, string]; rows: [string, string][] } };
export type Section = { h: string; blocks: Block[] };
export type Policy = {
  slug: string;
  appName: string;
  title: string;
  description: string;
  effective: string;
  updated: string;
  isoUpdated: string;
  dateLine?: string;
  meta?: string;
  intro: string;
  summary?: string[];
  sections: Section[];
};

export const policies: Policy[] = [
  {
    slug: "kryptsafe",
    appName: "KryptSafe",
    title: "KryptSafe Privacy Policy",
    description:
      "KryptSafe privacy policy: no data collection, no internet permission, and files encrypted on your device with AES-256-GCM. We cannot read or recover your files.",
    effective: "November 20, 2026",
    updated: "November 20, 2026",
    isoUpdated: "2026-11-20",
    dateLine: "Effective date: November 20, 2026 · Last updated: November 20, 2026",
    meta: "App: KryptSafe (package com.kryptsafe) · Publisher: Ziriverse",
    intro:
      'This Privacy Policy explains how KryptSafe ("the app", "we", "us") handles information. KryptSafe is a private, encrypted vault for photos, videos and documents that works entirely on your device. We built it so that we never have access to your data.',
    summary: [
      "We do not collect, receive, store, sell or share any personal data.",
      "KryptSafe does not request the internet permission, so it cannot send anything off your device.",
      "No accounts, no analytics, no advertising, no crash-reporting or tracking services.",
      "Your files are encrypted on your phone. We cannot read them or recover them.",
    ],
    sections: [
      { h: "1. Information we collect", blocks: [{ p: "None. The app does not transmit any information to Ziriverse or to any third party, and we operate no servers that receive data from the app. This includes your files, file names, usage activity, device identifiers, location, contacts and your PIN, passphrase or biometric data." }] },
      {
        h: "2. How the app works with your data",
        blocks: [
          { p: "Everything described here happens locally on your device." },
          {
            table: {
              head: ["Item", "What happens"],
              rows: [
                ["Photos, videos, documents you import", "Chosen by you through the Android picker, then encrypted with AES-256-GCM and stored in the app's private storage. File names, types and dates are encrypted along with the content. Files are decrypted in memory only while you view them, and no readable copies are written to the gallery or cache."],
                ["PIN or passphrase", "Never stored. It is used to derive a key (Argon2id) that protects your vault's master key. The wrapped key is additionally protected by the Android Keystore, which uses your phone's secure hardware where available."],
                ["Fingerprint / face unlock", "Handled entirely by Android's biometric system. The app receives only a yes/no result and never sees or stores biometric data."],
                ["Failed-attempt counters", "Stored encrypted on your device to enforce temporary lockouts and, if you turn it on, erase after repeated wrong attempts."],
                ["Settings (auto-lock, erase option)", "Stored on your device only."],
              ],
            },
          },
        ],
      },
      {
        h: "3. Permissions",
        blocks: [
          {
            ul: [
              "**No internet permission.** The app cannot connect to a network.",
              "**Media and files:** accessed only for items you select to import, and, if you ask, to remove the original after import (Android asks for your consent each time).",
              "**Biometric:** used only to unlock the app, through Android's system prompt.",
              "**Overlay protection:** the app asks Android to hide other apps' overlay windows over it, to defend against tap-jacking. No data is involved.",
            ],
          },
        ],
      },
      { h: "4. Export (Restore) feature", blocks: [{ p: "If you choose to export files, KryptSafe saves a decrypted copy to a folder you select. Exported copies are no longer protected by the vault, and other apps on your device may be able to read them. You are responsible for protecting exported files. The app shows a warning before exporting." }] },
      { h: "4a. Backup and second vault", blocks: [{ p: "If you create a backup, KryptSafe writes one encrypted file to a location you choose. It is protected by a separate passphrase that only you know and is never stored or sent anywhere; we cannot open or recover it. If you create a second vault, it is stored on your device only, encrypted with its own PIN or passphrase." }] },
      { h: "5. Sharing and third parties", blocks: [{ p: "We do not share information with anyone, because we do not have any. The app contains no advertising, analytics or tracking code. It includes open-source software for video playback and encryption (such as Android Media3, VLC and Argon2); these components run entirely on your device and do not send data anywhere." }] },
      { h: "6. Data security", blocks: [{ p: "The app uses AES-256-GCM encryption, Argon2id key derivation, Android Keystore protection, tamper-resistant lockout counters, and blocks screenshots and screen recording in release builds. No system is perfectly secure; in particular, a short PIN is easier to guess than a long passphrase, and malware on a compromised device may be able to view content while the vault is open. We recommend a passphrase or longer PIN and keeping your device updated." }] },
      { h: "7. Data retention and deletion", blocks: [{ p: 'Your data stays on your device until you delete it. Deleting items in the app removes them from the vault. Uninstalling the app, clearing its storage, or triggering the optional "Erase after failed attempts" feature permanently deletes your vault and its keys. Because we hold no copies, we have nothing to delete or return on our side.' }] },
      { h: "8. Important: no recovery", blocks: [{ p: "We cannot reset your PIN or passphrase or recover your files. If you forget your credential, or the vault is erased, your data is permanently inaccessible. Android backups of the app's data are disabled." }] },
      { h: "9. Your rights", blocks: [{ p: "Under laws such as the GDPR and CCPA, you may have rights to access, correct, delete or port personal data we hold about you, or to opt out of its sale. Because KryptSafe does not collect or hold personal data, and we do not sell or share it, there is no data for us to provide or delete. You control all of your data directly within the app and on your device." }] },
      { h: "10. Children's privacy", blocks: [{ p: "KryptSafe is a general-purpose utility and is not directed at children. Because we collect no information from anyone, we do not knowingly collect personal information from children." }] },
      { h: "11. Changes to this policy", blocks: [{ p: "We may update this policy from time to time. The latest version will always be available at this address with its updated date. If we ever change how the app handles data, we will update this policy before the change takes effect." }] },
      { h: "12. Contact us", blocks: [{ p: "Questions about this policy or the app:" }, { p: "Ziriverse" }, { p: "Email: ziriverse@gmail.com" }] },
    ],
  },
  {
    slug: "billziri",
    appName: "BillZiri",
    title: "BillZiri Privacy Policy",
    description:
      "BillZiri privacy policy: your business data stays on your phone. No accounts, no servers, no ads, no analytics. Backups are encrypted with a password only you know.",
    effective: "28 November 2026",
    updated: "28 November 2026",
    isoUpdated: "2026-11-28",
    intro:
      "BillZiri is an invoicing app for small businesses and freelancers in India. This policy explains what happens to your information when you use it. The short version: your business data stays on your phone, and we do not collect it.",
    sections: [
      { h: "1. Information we collect", blocks: [{ p: "None. BillZiri has no accounts, no sign-in and no servers of its own. The developer does not receive, store or see any of your data." }] },
      {
        h: "2. Information stored on your phone",
        blocks: [
          { p: "To work, the app stores the following only on your device:" },
          { ul: ["Your business profile, including name, GSTIN, address, contact details, bank and UPI details, logo and signature.", "Your customers, items, invoices, payments and expenses.", "Your settings, such as theme, app lock and reminder preferences."] },
          { p: "This data is deleted when you uninstall the app or clear its storage." },
        ],
      },
      { h: "3. Backups", blocks: [{ p: "If you create a backup, the app produces a file that is encrypted with a password you choose. You decide where it is saved (for example Google Drive or a USB drive). The password cannot be recovered by us or by anyone else. If you lose it, the backup cannot be opened." }] },
      { h: "4. Sharing", blocks: [{ p: "The app shares information only when you ask it to, for example when you share an invoice PDF, send a payment reminder by WhatsApp, SMS or email, or export a report. That content goes to the app you choose, and from then on that app's own privacy policy applies. BillZiri does not send anything on its own." }] },
      { h: "5. Purchases", blocks: [{ p: "BillZiri offers an optional paid plan, BillZiri Pro. Payments are handled entirely by Google Play. We never see your card or payment details. Google Play tells the app whether your Google account owns Pro, and the app remembers that answer on your phone. Google's own privacy policy applies to the purchase." }] },
      {
        h: "6. Permissions",
        blocks: [
          { ul: [
            "**Notifications:** to show the optional daily reminder about overdue invoices. These are created on your phone.",
            "**Run at startup:** to restore that reminder after your phone restarts.",
            "**Billing:** to let you buy Pro through Google Play.",
            "**Internet and network state:** added automatically by Google's Play Billing library. BillZiri itself does not send your data over the internet.",
          ] },
          { p: "The optional app lock uses your phone's own screen lock (PIN, pattern, password or fingerprint). BillZiri never receives your fingerprint or PIN." },
        ],
      },
      { h: "7. Analytics, advertising and tracking", blocks: [{ p: "BillZiri contains no advertising, no analytics and no crash-reporting tools, and it does not track you. Google Play may collect its own usage and crash information about apps installed through the store, under Google's policies." }] },
      { h: "8. Children", blocks: [{ p: "BillZiri is a business tool and is not directed at children under 13 (or the minimum age in your country). We do not knowingly collect information from children." }] },
      {
        h: "9. Your choices",
        blocks: [{ ul: ["You can edit or delete any record inside the app.", "You can delete all data by uninstalling the app or clearing its storage in your phone's settings.", "You can turn off notifications and the app lock at any time in the app or in your phone's settings."] }],
      },
      { h: "10. Not tax advice", blocks: [{ p: "BillZiri helps you prepare invoices and summaries. It is not a substitute for professional tax or legal advice. Please check your GST filings with a qualified accountant." }] },
      { h: "11. Changes to this policy", blocks: [{ p: "If this policy changes, the new version will be posted on this page with a new effective date." }] },
      { h: "12. Contact", blocks: [{ p: "Questions about this policy: ziriverse@gmail.com" }] },
    ],
  },
  {
    slug: "aetheria",
    appName: "Aetheria",
    title: "Aetheria: Legends Unbound Privacy Policy",
    description:
      "Privacy policy for Aetheria: Legends Unbound. Optional cloud account and game-progress sync, anonymous crash reports, no ads and no sale of personal data. Delete your account in-game.",
    effective: "13 June 2026",
    updated: "13 June 2026",
    isoUpdated: "2026-06-13",
    dateLine: "Aetheria: Legends Unbound · Ziriverse · Last updated: 13 June 2026",
    intro:
      'This Privacy Policy explains how Ziriverse ("we", "us") handles information in the mobile game **Aetheria: Legends Unbound** (the "Game"). By installing or using the Game, you agree to this policy.',
    sections: [
      {
        h: "1. Information We Collect",
        blocks: [
          {
            ul: [
              "**Account information (optional).** If you create a cloud account, we collect the email address and password you provide. Passwords are stored and verified by Supabase (our authentication provider) and are never visible to us in plain text.",
              "**Display name.** The username you choose for leaderboard display is stored with your account. Choose a name you are comfortable making public.",
              "**Game progress data.** When cloud save is enabled, we store your heroes collected, currencies, story chapter and stage progress, Endless Tower floor, team loadouts, settings, and leaderboard score.",
              "**Gameplay events.** Hero summon results and battle outcomes are recorded as part of your cloud save to reconstruct your game state across devices.",
              "**Diagnostic & device data.** If a crash occurs, we may collect anonymous technical information — device model, operating system version, device identifier, and error details — through our crash-reporting provider (Sentry) to diagnose and fix problems.",
            ],
          },
          { p: "You can play the entire Game offline without creating an account. We do **not** collect your contacts, location, camera, photos, microphone, or advertising identifiers, and the Game contains no third-party ads." },
        ],
      },
      {
        h: "2. How We Use Information",
        blocks: [
          { ul: ["To authenticate you and sync your game progress across devices.", "To display public leaderboard rankings (your chosen display name and score only).", "To diagnose crashes and improve stability and gameplay."] },
          { p: "We do not sell your personal information or use it for third-party advertising." },
        ],
      },
      {
        h: "3. Third-Party Services",
        blocks: [
          { ul: ["**Supabase** — authentication and cloud storage of game saves and leaderboard entries.", "**Sentry** — anonymous crash and error reporting."] },
          { p: "These providers process data on our behalf under their own security and privacy commitments." },
        ],
      },
      {
        h: "4. Data Retention & Deletion",
        blocks: [
          { p: "Cloud data is kept while your account exists. You can permanently delete your account and all associated cloud data at any time from within the Game: **Settings → Cloud → Delete Account**. This removes your authentication record, cloud save, leaderboard entry, and display name. Deletion is immediate and cannot be undone." },
          { p: "For full deletion instructions — including an email-based alternative — see our Account Deletion page." },
        ],
      },
      { h: "5. Children's Privacy", blocks: [{ p: "The Game is not directed to children under the age of 13 (or the minimum age required in your country), and we do not knowingly collect personal information from them. If you believe a child has provided us information, contact us and we will delete it." }] },
      { h: "6. Security", blocks: [{ p: "We use industry-standard measures, including encrypted transport (HTTPS) and access controls, to protect your information. No method of transmission or storage is completely secure, but we work to safeguard your data." }] },
      { h: "7. Changes to This Policy", blocks: [{ p: 'We may update this policy from time to time. Material changes will be reflected by the "Last updated" date above.' }] },
      { h: "8. Contact", blocks: [{ p: "Questions about this policy or your data? Contact us at ziriverse@gmail.com." }] },
    ],
  },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
