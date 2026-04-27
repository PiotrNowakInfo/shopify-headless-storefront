# SurgeryCode Headless Storefront

Portfolio project built by Piotr Nowak using React, Vite, Chakra UI and Shopify Storefront API.

GitHub profile:
[github.com/PiotrNowakInfo/](https://github.com/PiotrNowakInfo/)

Live Preview:
[shopify-headless-storefront.netlify.app](https://shopify-headless-storefront.netlify.app/)

## Project overview

SurgeryCode is a headless storefront concept that separates the presentation layer from the ecommerce engine. The frontend is responsible for speed, UX and brand experience, while Shopify handles product data, cart persistence and checkout.

This project is designed as a portfolio-ready example of modern headless commerce architecture and frontend integration with a real ecommerce platform.

## Visual Overview

<div align="center">
  <img src="src/assets/shopify-headless-storefront_netlify.webp" alt="Headless Storefront App Preview" width="800" style="border-radius: 8px; margin-bottom: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <br />
  <img src="src/assets/snippetshub-demo-myshopify.webp" alt="Shopify Store configuration" width="800" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
</div>

## Problems this project solves

- Shows how to connect a custom React frontend with Shopify Storefront API.
- Demonstrates how to build a storefront without relying on a default Shopify theme.
- Solves the common portfolio problem of showing both UI skills and real API integration in one project.
- Provides a safe demo mode with mock data when Shopify credentials are not configured yet.
- Separates business logic, cart state and UI into clean frontend layers.

## Benefits

- Faster and more flexible frontend experience than a traditional monolithic storefront.
- Better control over design, routing and interaction patterns.
- Easier future scaling into features like filtering, search, personalization or CMS-driven content.
- Strong portfolio value because it combines React architecture, API work and ecommerce logic.
- Clear proof of practical skills in headless commerce implementation.

## Main features

- product listing sourced from Shopify or local mock data
- product details page by product handle
- cart management with Shopify Cart API
- redirect to Shopify checkout
- loading, empty and error states
- responsive UI built with Chakra UI

## Tech stack

- React
- TypeScript
- Vite
- Chakra UI
- React Router
- Shopify Storefront API

## Project structure

```bash
src/
  components/
  context/
  hooks/
  lib/
  pages/
  styles/
  types/
```

## Running locally

1. Install dependencies with `npm install`.
2. Add Shopify environment variables in your local `.env`.
3. Start the app with `npm run dev`.

If Shopify credentials are missing, the application falls back to demo mode with local mock products. This makes development easier while the real store connection is still being prepared.

## Why it works well in a portfolio

- It presents a real business-oriented use case instead of a simple demo widget.
- It shows frontend architecture decisions, not only visuals.
- It proves integration with an external commerce platform.
- It is easy to extend with advanced ecommerce features in future iterations.

## Author

Piotr Nowak  
GitHub: [github.com/PiotrNowakInfo/](https://github.com/PiotrNowakInfo/)
