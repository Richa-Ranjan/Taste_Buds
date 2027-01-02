# Taste Buds — Premium Catering & Culinary Experiences

A modern, responsive catering website for **Taste Buds**, built with Next.js. The project migrates the original single-page HTML website into a structured Next.js application, making future CRM integration and feature development easier.

## 🌐 Links

- **Original Website:** https://tastebuds.co.in/
- **GitHub Repository:** https://github.com/Richa-Ranjan/Taste_Buds
- **Next.js Deployment:** Coming soon

## ✨ Features

- Premium, responsive website design
- Catering services and business information
- Food and catering menu catalogue
- Image gallery
- Interactive chatbot
- Customer enquiry and booking form
- Responsive navigation and user interface
- Google Reviews integration link

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Frontend:** React.js, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **Integration:** Google Apps Script
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## 📁 Project Structure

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
├── .env.example
├── next.config.ts
├── package.json
├── package-lock.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Richa-Ranjan/Taste_Buds.git
cd Taste_Buds
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
GOOGLE_APPS_SCRIPT_URL=your_google_apps_script_url
```

Add the actual deployed Google Apps Script URL if enquiry submission is configured. Do not commit private environment values to GitHub.

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Build for production

```bash
npm run build
```

### 6. Start the production server

```bash
npm start
```

## 🔧 Future Enhancements

- CRM integration for managing customer enquiries
- Backend-powered customer and enquiry management
- Production-ready authentication
- Improved chatbot integration
- Enhanced booking and customer management workflows

## 📌 Notes

- The chatbot currently maintains conversation state in the browser.
- Login and registration functionality is a demonstration and is not production authentication.
- Enquiry delivery depends on the configured Google Apps Script integration.

## 👩‍💻 Developer

**Richa Ranjan**

- GitHub: https://github.com/Richa-Ranjan
- LinkedIn: https://linkedin.com/in/rranjan-tech

---

*Built to modernize the Taste Buds digital experience and support future business and CRM integrations.*
