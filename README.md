# Aditya Studio

A Next.js portfolio of websites, booking experiences, and business tools. Visitors can browse 21 projects, explore 15 project sites hosted inside the app, and request a website sample for their business.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
git clone https://github.com/adityab894/studio-portfolio.git
cd studio-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Visit `/work` for the searchable project collection or open `/site/daybreak-cafe` to explore a hosted project.

## Project structure

| Location | What to edit |
| --- | --- |
| [src/app](src/app) | Next.js App Router pages and route handlers, including project details, industry pages, solutions, and the sample request API |
| [src/components/StudioShell.jsx](src/components/StudioShell.jsx) | Shared studio branding, navigation, and footer |
| [public/ui/data/projects.js](public/ui/data/projects.js) | Project records, industry categories, and solution listings |
| [src/lib/brands](src/lib/brands) | Pages and layouts for the individual hosted project sites |
| [public/ui](public/ui) | Stylesheets and browser interactions for the portfolio, demos, and enquiry form |
| [public/assets](public/assets) | Project screenshots, images, and other static assets |

## Sample enquiries

The form at `/sample` posts to `/api/requests`. The server validates the business name, brief, website, preferred reply method, and contact details. When a visitor follows a sample link from a project, industry, or solution page, the form includes that context in the enquiry.

Formspree delivers accepted enquiries to **adityabisht894@gmail.com**. The configured form works locally as well as in production, so submitting a local test sends a real notification. If the form cannot confirm submission, visitors can open an email draft containing their brief.

To use a different Formspree form, set `FORMSPREE_FORM_ID` to its form ID in `.env.local` for development or in the hosting environment for production. Manage the recipient address in Formspree. The [API route](src/app/api/requests/route.js) selects the form, and the [intake handler](src/lib/intake.mjs) validates and forwards its fields.

## Production

```sh
npm ci
npm run build
npm start
```

For Vercel, import this repository, select the **Next.js** framework preset, and use the repository root as the project directory. The app needs a server runtime for the enquiry API and the dynamically rendered project sites.
