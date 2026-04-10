# VERSO SOFTECH - Product Requirements Document

## Original Problem Statement
Build a modern, attractive landing page and product pages for an automotive ecosystem called VERSO SOFTECH. The request includes creating separate pages for various products (Reports, Workshops, Providers, Owners, Web Platform) and a detailed Vehicle History Report UI (Informe Vehicular). Frontend/UI only using mock data, with a premium design, specific brand colors, and no backend integration at this stage.

## User Personas
- Vehicle buyers wanting to check vehicle history before purchase
- Vehicle owners tracking maintenance
- Workshop/service providers managing vehicle records
- Insurance companies checking vehicle claims

## Core Requirements
- Premium, modern design (glass-morphism, shadows, dark theme)
- Multi-page routing for all VERSO products
- No "CARFAX" references ever
- Frontend-only with mock data (user explicitly requested no backend)
- Spanish language throughout

## Architecture
```
/app/frontend/src/
  components/ - Header, Footer, HeroSection, etc.
  pages/ - Home, ReportsPage, InformeVehicularPage, TalleresPage, etc.
  data/ - mock.js (mock copy data)
  components/ui/ - shadcn/ui components
```

## What's Been Implemented
- [DONE] Landing page with shadcn/ui components
- [DONE] Multi-page routing (Home, Reports, Talleres, Proveedores, Propietarios, Plataforma, FAQ)
- [DONE] Scroll-aware header with "INGRESAR" CTA
- [DONE] Content populated from user-provided Word document
- [DONE] Custom logo (without "SOFTECH")
- [DONE] Premium InformeVehicularPage with mock data (summary cards, timeline, accidents, fines, owners)
- [DONE] Dropdown menu for products under "SOLUCIONES"
- [DONE] Confirmation dialog before vehicle report search (VIN/PLACA verification) - Feb 2026
- [DONE] Updated search form: dual mode with toggle - VIN (single field) or PLACA (placa + tipo documento colombiano CC/CE/TI/PA/NIT + número documento) - Feb 2026
- [DONE] Confirmation modal updated to show all three fields (placa, tipo doc, número doc) - Feb 2026

## Prioritized Backlog

### P1 - Next Up
- Backend Integration (Phase 1): APIs + MongoDB for Vehicle History Reports
- PDF generation/download for "Descargar Informe PDF" CTA

### P2 - Future
- Real backend search logic for VIN and License Plate
- User authentication for "INGRESAR" button
