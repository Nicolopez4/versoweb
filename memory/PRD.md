# VERSO SOFTECH - Product Requirements Document

## Original Problem Statement
Build a modern, attractive landing page and product pages for an automotive ecosystem called VERSO SOFTECH. The request includes creating separate pages for various products (Reports, Workshops, Providers, Owners, Web Platform) and a detailed Vehicle History Report UI (Informe Vehicular). Frontend/UI only using mock data, with a premium design, specific brand colors, and no backend integration at this stage.

## User Personas
- Vehicle buyers wanting to check vehicle history before purchase
- Vehicle owners tracking maintenance
- Workshop/service providers managing vehicle records
- Insurance companies checking vehicle claims

## Core Requirements
- Premium, modern SaaS design (dark theme #050505, glass-morphism, rounded-3xl cards)
- Dual-product focus: Reports (fuchsia/rose) + Talleres (cyan/blue)
- Multi-page routing for all VERSO products
- No "CARFAX" references ever
- Frontend-only with mock data (user explicitly requested no backend)
- Spanish language throughout
- Mobile-first responsive design

## Design System
- Fonts: Outfit (headings), Satoshi (body)
- Reports: bg-gradient-to-r from-fuchsia-500 to-rose-500
- Talleres: bg-gradient-to-r from-cyan-400 to-blue-500
- Background: #050505, Surface: #111111, Borders: #262626
- Cards: rounded-3xl, 1px borders
- Buttons: rounded-full, gradient fills

## Architecture
```
/app/frontend/src/
  pages/
    Home.jsx (11-section landing: Hero, Quick Selection, Problem, Solution, Features, Modules, Benefits, Plans, Reports, Coming Soon, Final CTA)
    ReportsPage.jsx (Dual VIN/PLACA search + confirmation dialog)
    InformeVehicularPage.jsx (Vehicle history report with mock data)
    TalleresPage.jsx, ProveedoresPage.jsx, PropietariosPage.jsx, PlataformaPage.jsx, FAQPage.jsx
  components/
    Header.jsx (scroll-aware, transparent→solid), Footer.jsx
    ui/ (shadcn components)
  data/mock.js
```

## What's Been Implemented
- [DONE] Initial landing page setup
- [DONE] Multi-page routing (Home, Reports, Talleres, Proveedores, Propietarios, Plataforma, FAQ)
- [DONE] Scroll-aware header with "INGRESAR" CTA
- [DONE] Content populated from user-provided Word document
- [DONE] Custom logo (without "SOFTECH")
- [DONE] Premium InformeVehicularPage with mock data
- [DONE] Dropdown menu for products under "SOLUCIONES"
- [DONE] Confirmation dialog before vehicle report search
- [DONE] Dual search mode: VIN (single field) or PLACA (placa + tipo doc colombiano + número)
- [DONE] **COMPLETE LANDING REDESIGN** - 11 sections optimized for conversion (Feb 2026):
  1. Hero "Descubre VERSO" with dual CTAs
  2. Quick Selection Cards (Reports + Talleres)
  3. Problem Section (4 pain points for workshops)
  4. Solution Section (VERSO Talleres)
  5. Features Grid (6 cards)
  6. Differential Modules (5 sections: Cotización, Checklist, Seguimiento, QR, Mantenimiento)
  7. Benefits (stats: +35%, -80%, 3x)
  8. Plans (Básico free, Profesional $99.000, Enterprise custom)
  9. Vehicle Reports Section (fuchsia theme with 8 includes)
  10. Coming Soon (Propietarios + Proveedores)
  11. Final CTA (dual buttons)

## Prioritized Backlog

### P1 - Next Up
- Backend Integration (Phase 1): APIs + MongoDB for Vehicle History Reports
- PDF generation/download for "Descargar Informe PDF" CTA

### P2 - Future
- Real backend search logic for VIN and License Plate
- User authentication for "INGRESAR" button
- Contact form functionality for "CONTACTANOS" button
