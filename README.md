# Frost Tweaks Platform — starter

A Next.js 15 + Supabase starter for the Frost Tweaks platform.

## Included
- Frost-blue responsive landing page and product catalog
- Supabase email/password registration and login UI
- Protected starter dashboard
- Database schema for products, purchases and licenses
- Stripe server-side integration placeholders

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Create a Supabase project and set the URL and anon key in `.env.local`.
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. In Supabase Authentication settings, configure your local site URL (`http://localhost:3000`) and email redirect URLs.
7. Run `npm run dev`, then open `http://localhost:3000`.

## Before production
- Set a strong server-only `SUPABASE_SERVICE_ROLE_KEY`; never expose it in browser code.
- Implement middleware/session refresh and account email verification policy.
- Add admin role management using server-controlled claims or a protected admin table. Never trust a client-supplied `is_admin` field.
- Implement Stripe Checkout with server-created Checkout Sessions and real Stripe Price IDs.
- Complete the webhook: verify signature, verify paid status/currency/amount, process idempotently, write purchase and license using service role.
- Add refund/revocation flows, rate limits, audit logs, abuse protection and tests.
- Do not store raw license keys in plaintext; store a cryptographic hash and show the key only once.
- Configure custom domain `frosttweaks.com` at your host and DNS provider; enforce HTTPS.
- Add privacy policy, terms, refund policy, support contact and company/payment details as legally required.

## Important
This is a development starter, not a production-ready paid store. Checkout intentionally returns 501 until the payment flow and webhook persistence are implemented and tested. Never accept payment for a product until delivery, support, refund terms and legal/payment-account requirements are ready.

\n## Cloudflare Workers deployment\n
This project is configured for Cloudflare Workers using OpenNext.
1. Push the complete project to the connected GitHub repository root.
2. In Cloudflare Workers Git integration, set Build command to `npx opennextjs-cloudflare build`.
3. Set Deploy command to `npx opennextjs-cloudflare deploy`.
4. Preview command can be `npx opennextjs-cloudflare preview`.
5. Add environment variables from `.env.example` in the Worker settings before using Supabase features.
6. For local setup, run `npm install`, then `npm run preview`.
\nDo not enable payments until Stripe checkout, webhook persistence, policies and legal setup are completed.
