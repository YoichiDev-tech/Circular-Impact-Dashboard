# Circular Impact Dashboard

A lightweight circular-economy operations prototype built with React, TypeScript, Vite and Tailwind CSS.

## Current MVP scope

- Dashboard concept with sample KPIs, material composition, waste trend and operational insights.
- Multi-location waste estimator with validated inputs, add/remove/clear actions and browser-local persistence.
- Indicative monthly waste, diversion and CO₂e estimates with visible model assumptions.
- Responsive layout and keyboard-visible focus states.

## Run locally

```bash
npm install
npm run dev
```

Production build and lint checks:

```bash
npm run build
npm run lint
```

## Important limitations

This is a demonstrator, not a verified environmental accounting product. Dashboard figures are illustrative sample data. Estimator outputs are heuristic planning estimates based on employee count and selected waste profile; they are not measured results, audited emissions calculations, or suitable for regulatory claims. Estimator data is stored in the current browser only and is not synced between users or devices.

Before commercial deployment, define the target customer and reporting methodology, validate calculation factors with qualified domain sources, add authenticated multi-tenant storage and role-based access, implement data import/export and audit history, and complete security, accessibility and end-to-end testing.

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- React Router

## Author

Yoichi dev
