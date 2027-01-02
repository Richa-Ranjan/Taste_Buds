<div align="center">

# Taste Buds — Premium Catering & Culinary Experiences

**A premium digital experience for a catering and hospitality brand.**

[Visit Live Website](https://taste-buds-seven.vercel.app/) · [Original Website](https://tastebuds.co.in/) · [GitHub Repository](https://github.com/Richa-Ranjan/Taste_Buds)

</div>

Taste Buds is a catering brand based in Kolkata, specialising in bespoke catering experiences, thoughtfully curated menus, live food stations, and hospitality for weddings, corporate functions, and private celebrations.

This project modernises the brand’s website, keeping its visual identity while moving it to a structured Next.js application that can support future business requirements and CRM integration.

## 🌐 Project Information

| Detail | Information |
| --- | --- |
| Project | Taste Buds Website |
| Industry | Catering & Hospitality |
| Client / Brand | Taste Buds |
| Framework | Next.js 15 |
| Deployment | Vercel |
| Project Type | Company / Client Website Development |

## 🖥️ Website Preview

![Taste Buds homepage](docs/assets/taste-buds-homepage.png)

*Homepage showcasing the brand identity, navigation, event booking calls to action and customer support.*

## ✨ Website Features

**Brand experience and interface**

- Elegant visual design reflecting the brand’s identity
- Responsive layout for desktop, tablet and mobile
- Structured navigation across all website sections
- Prominent event booking and package exploration actions

**Catering and business presentation**

- Detailed presentation of catering services
- Curated packages and menu catalogues
- Food and event photography gallery
- Brand information and journal articles

**Customer engagement**

- Chatbot for visitor assistance
- Enquiry and event booking forms
- Enquiry API integration
- Direct access to the brand’s Google reviews

## 🛠️ Technology Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Frontend | React, TypeScript, JavaScript |
| Styling | Tailwind CSS |
| API | Next.js API Routes |
| External Integration | Google Apps Script |
| Deployment | Vercel |
| Version Control | Git & GitHub |

## 🏗️ Development & Technical Contributions

- Migrated the single-page HTML website to Next.js 15 with the App Router
- Organised page markup, site interactions and styles into separate modules
- Moved images and menus into the public directory and optimised images as WebP
- Preserved the original branding, typography, colours and content
- Implemented an API endpoint for customer enquiries
- Deployed the application through Vercel

## ⚙️ Setup

Requires Node.js 20 or later.

```bash
git clone https://github.com/Richa-Ranjan/Taste_Buds.git
cd Taste_Buds
npm install
npm run dev
```

To save enquiries, set `GOOGLE_APPS_SCRIPT_URL` in `.env.local` (see `.env.example`).

## 📂 Project Structure

```text
Taste_Buds/
├── docs/assets/
├── public/
│   ├── images/
│   └── menus/
├── src/
│   ├── app/
│   │   ├── [[...slug]]/page.tsx
│   │   ├── api/enquiries/route.ts
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   └── LegacySite.tsx
│   └── legacy/
│       ├── home-markup.ts
│       └── site-runtime.js
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🔮 Future Development Scope

- CRM integration for centralised enquiry management
- Advanced event booking and management workflows
- Backend-powered menu and content management
- Production-ready customer authentication (the current login is a demo)
- Enhanced chatbot and engagement features
- Administrative tools

## 👩‍💻 Development Contribution

**Role:** Website Development | Frontend & Next.js Migration

Contributed to modernising the Taste Buds digital presence by migrating its website to Next.js, maintaining the brand experience, organising the application architecture and laying the technical foundation for future integrations.

---

<div align="center">

**Taste Buds — Catering by Design**<br>
Crafting memorable culinary experiences for every celebration.

</div>
