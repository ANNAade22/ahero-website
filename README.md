# AHERO Website

Single-page website for **Accelerating Her Rights Organization (AHERO)** — a Minnesota nonprofit corporation empowering women and girls through rights education, digital inclusion, economic opportunity, health awareness, and community support.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (subtle scroll reveals)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- Donate flow is an **inquiry form** only (no payment gateway yet).
- Contact/donate submissions POST to `/api/inquiry` and are logged server-side until email/CRM wiring is added.
- Public copy follows the AHERO Website Content Package; legal status reflects Minnesota nonprofit corporation filings.
