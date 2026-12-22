# EquipRent

A role-based equipment rental marketplace. Owners list equipment, customers browse, book and pay online, and admins approve listings and manage the platform.

**Live site:** https://equip-rent-client-app.vercel.app
**Server repo:** https://github.com/Murad114370/equip-rent-server
**Server API:** https://equip-rent-server-eight.vercel.app

## Key features
- Email/password and Google sign-in (Better Auth), JWT-verified API and role-based access (Customer, Owner, Admin)
- Public equipment browsing with server-side search, filters (category, rental type, price, availability), sorting and pagination
- Equipment details, favorites, booking modal with live availability and price estimate
- Stripe Checkout payments (test mode) with booking and payment records
- Customer, Owner and Admin dashboards with tables, role-aware sidebar and analytics charts
- Admin: approve/reject listings, manage user roles, cancel bookings with Stripe refund
- Dark/light theme, responsive layout, Framer Motion animations

## Tech stack
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Better Auth (MongoDB adapter), Framer Motion, Recharts

## npm packages
next, react, better-auth, @better-auth/mongo-adapter, mongodb, framer-motion, recharts, lucide-react, react-toastify, next-themes, tailwindcss, class-variance-authority, shadcn.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev`

## Notes
- Customer reviews on the home page are sample content.
- Payments use Stripe **test mode**. Test card: `4242 4242 4242 4242`, any future date, any CVC.