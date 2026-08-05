# VERSO SOFTECH - Product Requirements Document

## Original Problem Statement
Build a premium, conversion-optimized landing page for VERSO SOFTECH, a Colombian automotive software startup. Two products: VERSO TALLERES (active SaaS for workshops) and VERSO REPORTES (coming soon - vehicle reports). Design inspired by Linear.app, Stripe, Vercel.

## User Personas
- Workshop owners/managers in Colombia looking to digitize operations
- Future: Vehicle buyers wanting history reports

## Brand Identity
- Eclipse #0A0817 (background), Carbon #1B1530 (cards), Forge #4F46FF (CTA primary), Ion #FFFFFF (text)
- Signal #00E5D0 (accent), Pulse #FF2D7A (reports accent)
- Fonts: Outfit (headlines), Inter (body), Space Grotesk (captions)

## Architecture
```
/app/frontend/src/
  pages/Home.jsx (8-section landing: Hero, Social Proof, Problem, Product, Plans, Reportes, Testimonials, CTA Final)
  pages/ReportsPage.jsx, InformeVehicularPage.jsx, TalleresPage.jsx, etc.
  components/Header.jsx (sticky, smooth scroll nav), Footer.jsx, ui/ (shadcn)
```

## What's Been Implemented
- [DONE] Initial MVP with multi-page routing
- [DONE] Vehicle Report search with dual VIN/PLACA + Colombian ID types
- [DONE] Confirmation dialog before search
- [DONE] **COMPLETE LANDING REDESIGN v3** (Feb 2026) — Premium SaaS landing:
  1. Hero "Digitaliza tu taller" with Forge gradient, dual CTAs, dashboard mockup
  2. Social Proof bar (Servinyección validation)
  3. Problem Section (4 cards with status colors)
  4. Product Section (7-step flow + 9 module cards with real screenshots + client experience)
  5. Plans (4 tiers: Serviteca $49K, Básico $89K, Pro $159K, Premium $329K COP)
  6. VERSO Reportes "Próximamente" with email early access
  7. Testimonials (Servinyección quote + metrics)
  8. CTA Final "Deja de perder plata en papel" with WhatsApp
  9. New Header (sticky, Talleres/Reportes/Planes/Contacto + "Pide tu DEMO")
  10. New Footer (VERSO SOFTECH S.A.S., redes, legal)

## Prioritized Backlog
### P0 - User may send more product screenshots to add to modules
### P1 - Backend Integration for Vehicle Reports
### P1 - PDF generation for reports
### P2 - Real search logic for VIN/Placa
### P2 - User authentication
