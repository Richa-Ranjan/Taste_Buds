# Taste Buds | Premium Catering & Culinary Experiences

A premium, responsive catering website developed for **Taste Buds**, showcasing its culinary offerings, catering services, menus, and customer enquiry experience.

The project has been migrated from a traditional single-page HTML website to a modern **Next.js application**, providing a more structured and scalable foundation for future enhancements and CRM integration.

## 🌐 Project Links

- **Live Website:** https://taste-buds-seven.vercel.app/
- **Original Website:** https://tastebuds.co.in/

## ✨ Key Features

- **Premium UI/UX:** Clean, elegant, and responsive design aligned with the Taste Buds brand identity.
- **Catering Services:** Dedicated presentation of catering offerings and business information.
- **Digital Menu Catalogue:** Organised food menus for customers to explore.
- **Food Gallery:** Visual showcase of culinary creations and catering experiences.
- **Interactive Chatbot:** Conversational interface to assist visitors with relevant information.
- **Customer Enquiry Form:** Structured enquiry submission experience.
- **Responsive Navigation:** Optimised browsing experience across desktop, tablet, and mobile devices.
- **Google Reviews Integration:** Direct access to the brand's Google reviews.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 15 |
| Frontend | React.js, TypeScript |
| Styling | Tailwind CSS |
| Architecture | Next.js App Router |
| API | Next.js API Routes |
| Integration | Google Apps Script |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 📂 Project Architecture

```text
Taste_Buds/
├── public/
│   ├── images/
│   └── menus/
├── src/
│   ├── app/
│   │   ├── [[...slug]]/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── enquiries/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   └── LegacySite.tsx
│   └── legacy/
│       ├── home-markup.ts
│       └── site-runtime.ts
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## ⚙️ Implementation Highlights

- Migrated the original website into a Next.js App Router architecture.
- Organised the application into dedicated components and supporting modules.
- Preserved the existing brand identity, visual styling, content, and menu catalogue.
- Structured public assets under the `public` directory.
- Implemented an API route for handling customer enquiries.
- Established a foundation for future CRM connectivity and backend enhancements.

## 🚀 Future Scope

- CRM integration and centralised enquiry management.
- Enhanced customer booking and management workflows.
- Production-ready authentication.
- Advanced chatbot capabilities.
- Backend-driven content and menu management.

## 👩‍💻 Developer

**Richa Ranjan**

- [GitHub](https://github.com/Richa-Ranjan)
- [LinkedIn](https://linkedin.com/in/rranjan-tech)

---

**Taste Buds — Bringing Culinary Experiences to Life.**
