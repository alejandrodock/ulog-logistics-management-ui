# ULOG — Logistics & Order Management Web Interface

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Stack: React 19 · Vite 7 · React Router 7](https://img.shields.io/badge/Stack-React%2019%20%7C%20Vite%207-61DAFB.svg)]()

A modern, modular web frontend prototype for **specialized logistics operations, dispatch order management, and carrier assignment**, built with **React 19**, **React Router 7**, **Vite 7 (SWC)**, and scoped **CSS Modules**.

---

## Live Application Screenshots

| Sign-In Screen | Order Management Workspace |
| :---: | :---: |
| ![ULOG Sign In](docs/screenshots/ulog-login.png) | ![ULOG Order Management](docs/screenshots/ulog-orders.png) |

---

## Architecture & Features

- **Persistent Navigation Shell (`MainLayout`, `Header`, `Sidebar`)**: Responsive sidebar with custom SVG operational icons across Dashboard, Order Management, Carrier Assignment, Delivery Tracking, Order Closure, and Settings.
- **Dispatch Order Creation (`GestionPedidos`)**: Validated order-entry form supporting client/facility, delivery schedule, compound type, requested activity/unit, physical state, and modal confirmation (`ModalConfirmacion`).

---

## Local Development

```bash
npm install
npm run dev      # Start Vite development server
npm run lint     # Run ESLint checks
npm run build    # Create production bundle
```

---

## Credits & License

Developed collaboratively as a hackathon / team frontend project (originally hosted alongside [`Atem-CT/Sistema-ULOG`](https://github.com/Atem-CT/Sistema-ULOG)). Licensed under the [MIT License](LICENSE).
