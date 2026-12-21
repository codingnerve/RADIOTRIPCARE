# RadioTripCare

Website for [radiotripcare.com](https://radiotripcare.com): an independent service that helps US drivers with car satellite radio.
Built with Next.js (App Router), TypeScript, Tailwind CSS and MongoDB.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

`npm run lint` and `npm run build` should both pass before you deploy.

## Before launch

1. Set `NEXT_PUBLIC_SUPPORT_EMAIL`. Until then the site shows the placeholder `support@radiotripcare.com`. The phone number defaults to `1-877-438-0912` (in `src/config/site.ts`); `NEXT_PUBLIC_SUPPORT_PHONE` overrides it. Both are read at build time, so rebuild after changing them.
2. Set `MONGODB_URI` and `RATE_LIMIT_SALT`. Without a database, the form shows an error and asks the visitor to call or email.
3. Set `NEXT_PUBLIC_SUPPORT_HOURS` only once the hours are confirmed. It stays hidden while empty.
4. Have a lawyer review the Privacy Policy, Terms & Conditions and Disclaimer.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/config/site.ts` | Name, URL, phone, email, hours |
| `src/content/` | All copy: services, radio devices, screen messages, FAQs, photos |
| `src/app/globals.css` | Design tokens: colors, type scale, spacing |
| `src/components/` | UI, layout, form and page sections |
| `src/lib/validation.ts` | Form rules shared by the browser and the API |
| `src/server/` | Backend: controller, services, models, database |

To add a service, add its slug in `src/content/service-slugs.ts` and an entry in `src/content/services.ts`. The page, navigation, form and sitemap follow.

## Form and API

`POST /api/enquiry` accepts JSON and saves to the `enquiries` collection.

Request path: route handler → controller (size limit, validation, spam check) → rate limit → service → model → MongoDB.

- Spam: hidden field, minimum fill time and a same-site check
- Rate limit: 8 requests per 10 minutes per visitor, stored in MongoDB with the IP hashed
- Text that looks like a payment card number is refused

New requests are only stored for now. To email the team or send them to a CRM, add it in `src/server/services/enquiry.service.ts`.

## Photo credits

Photos are from [Unsplash](https://unsplash.com/license), stored in `src/assets/images/`. Unsplash image IDs:

| File | ID |
| --- | --- |
| driver-dash | 1449965408869-eaa3f722e40d |
| satellite-earth | 1446776811953-b23d57bd21aa |
| suv-desert | 1533473359331-0135ef1b58bf |
| radio-antenna | 1487180144351-b8472da7d491 |
| paperwork | 1554224155-6726b3ff858f |
| road-trip-van | 1469854523086-cc02fe5d8800 |
| canyon-road | 1500530855697-b586d89ba3ee |
| earth-night | 1451187580459-43490279c0fa |
| support-desk | 1587560699334-cc4ff634909a |
