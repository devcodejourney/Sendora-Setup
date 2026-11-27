# <img src="public/sendora_icon_1771581450522.jpg" align="center" width="40"> Sendora

<div align="center">
  <img src="public/sendora.svg" alt="Sendora Banner" width="100%" />
</div>

**The Ultimate Multi-Channel Bulk Messaging, Inbox & AI Auto-Reply Desktop App**
Sendora is a premium desktop application for high-performance outreach across **WhatsApp, Telegram, Facebook Messenger, and Email** from a single place. Built on **Electron** and **React**, it handles bulk campaigns, two-way inboxes, AI auto-replies, scheduling, compliance, lead generation, and contact management — all running locally on your own machine.

---

## 🚀 Key Features

- **Four Channels, One App**: WhatsApp (Direct via QR, or Cloud API), Telegram (**Bot API** _and_ full **User Account** via MTProto), Facebook Messenger (Graph API), and Email (your own SMTP & IMAP).
- **Cold Outreach Follow-Up Sequences**: Create multi-step drip sequences with delay timers (e.g., Step 1 initial outreach, Step 2 after 48h if no reply, Step 3 after 72h).
- **Smart "Stop on Reply" Autoresponder**: Follow-up emails and messages automatically halt for any prospect as soon as they reply, preventing unwanted follow-ups.
- **AI Auto-Reply OR Manual Handover**: Seamless handover when leads reply — either let AI handle the conversation with contextual product answers, or flag the prospect for direct 1-click human sales takeover.
- **Two-Way Inboxes Across All Channels**: Real-time two-way inboxes for WhatsApp, Telegram, Messenger, and **Email (IMAP)**.
- **Scheduled Campaigns**: Queue or schedule bulk blasts on **any** channel — background execution, anti-ban throttling, and crash-resilient persistence.
- **Compliance / Do-Not-Contact**: Per-channel blocklist enforced before every send, with bulk import and automatic opt-out on stop-words.
- **Lead Finder**: Discover new prospects from **Google Maps** and **LinkedIn** with no paid API and auto-enrich websites for **email & WhatsApp**.
- **Contact Management**: CRM contacts plus named recipient lists, import/export via CSV/Excel.
- **Local & Secure**: All data stays on your machine; secrets (API keys, SMTP / IMAP / Telegram / Messenger tokens) are encrypted at rest. Sleek dark UI on Tailwind CSS v4 + Framer Motion, built with Vite for speed.

---

## 🛠️ Tech Stack

### Frontend (Client Side)

Built with modern web technologies for a premium user experience.

| Category       | Technology                                      | Description                                        |
| :------------- | :---------------------------------------------- | :------------------------------------------------- |
| **Framework**  | [React v19](https://react.dev/)                 | Core UI library for component-based architecture.  |
| **Styling**    | [Tailwind CSS v4](https://tailwindcss.com/)     | Modern CSS framework for rapid, responsive design. |
| **Build Tool** | [Vite](https://vitejs.dev/)                     | Next-generation frontend tooling for speed.        |
| **Icons**      | [Lucide React](https://lucide.dev/)             | Clean, consistent SVG icons.                       |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | Production-ready motion library for React.         |
| **Routing**    | [React Router](https://reactrouter.com/)        | Declarative routing for single-page applications.  |

### Backend (Main Process)

Harnessing Node.js and Electron for desktop integration.

| Category              | Technology                                                       | Description                                   |
| :-------------------- | :--------------------------------------------------------------- | :-------------------------------------------- |
| **Runtime**           | [Node.js](https://nodejs.org/)                                   | JavaScript runtime environment.               |
| **Desktop Framework** | [Electron](https://www.electronjs.org/)                          | Framework for cross-platform desktop apps.    |
| **WhatsApp Engine**   | Multi-device WhatsApp Web engine                                 | QR-based direct connection (no API key needed).|
| **Telegram Engine**   | [GramJS](https://github.com/gram-js/gramjs) + Bot API            | User Account (MTProto) and Bot API transports.|
| **Email Engine**      | [Nodemailer](https://nodemailer.com/)                            | Bulk email through the user's own SMTP.       |
| **Storage**           | Local JSON files (Electron `userData`)                           | Simple, portable, file-based data persistence.|
| **Logging**           | [Pino](https://github.com/pinojs/pino)                           | Super fast, low overhead Node.js logger.      |

---

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [NPM](https://www.npmjs.com/) (Installed with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/sendora.git
   cd sendora
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To run the application in development mode with Hot Module Replacement (HMR):

```bash
npm run electron:dev
```

### Building for Production

To package the application for Windows:

```bash
npm run build
```

## The installer will be generated in the `release/` directory.

The generated `dist/` folder is a local build artifact only and should not be included in the CodeCanyon source package.

## 📂 Project Structure

```text
├── electron/          # Electron Main Process (Main logic, WhatsApp engine)
├── src/               # Frontend Source (React components, hooks, styles)
│   ├── components/    # Reusable UI components
│   ├── pages/         # Application screens/pages
│   └── assets/        # Static assets (Images, Global CSS)
├── public/            # Publicly accessible static files
├── build/             # Build assets (Icons for the installer)
└── documentation/     # HTML buyer/developer documentation
```

---

## 📖 Documentation

Full setup, configuration and acceptable-use guidance is in
**[documentation/documentation.html](documentation/documentation.html)**. Version history is in
**[CHANGELOG.md](CHANGELOG.md)**.

Two files hold everything you need to rebrand the app:

- `src/config/branding.js` — your support/contact details (shown in-app).
- `electron/appConfig.js` — your license-server URL.

---

## ⚖️ License & Acceptable Use

Sold under the **Envato Market (CodeCanyon)** license — see [LICENSE](LICENSE).

Sendora is a communication tool; the operator is solely responsible for lawful,
ToS-compliant use. WhatsApp direct mode uses an unofficial WhatsApp Web engine
and the **Lead Finder** collects public data from Google Maps / LinkedIn —
both may conflict with those platforms' Terms of Service. Comply with anti-spam
and data-protection law (CAN-SPAM, GDPR, TCPA, etc.), honor opt-outs, and use
the built-in Do-Not-Contact list. Provided "as is", without warranty. See §9 of
[documentation/documentation.html](documentation/documentation.html).

[def]: Sendora-svg.svg
