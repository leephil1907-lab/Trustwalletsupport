# Independent Wallet Support

A responsive, motion-enhanced customer support platform for people using Trust Wallet and other self-custody wallets.

## Positioning
This is an independent support resource. It is not operated by, affiliated with, or endorsed by Trust Wallet or DApps Platform, Inc. It never requests recovery phrases, private keys, wallet passwords, or transaction signatures.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- PostgreSQL / Prisma (backend integration phase)
- Render deployment

## Run locally
```bash
npm install
npm run dev
```

## Environment
Copy `.env.example` to `.env.local` and configure the database and mail provider before enabling ticket persistence.

## Current implementation
The initial UI foundation includes a responsive support home, searchable issue journeys, wallet-specific support topics, ticket-intake interface, security guidance, and motion transitions. Production ticket submission requires the database and email service to be configured.
