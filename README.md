# 🌱 Agri Nova - Frontend E-Commerce Platform

_Last Updated: August 10, 2026_

## 📖 Overview

Agri Nova is a modern, fully-responsive e-commerce frontend web application built with React. Designed with a focus on premium UI/UX, the platform allows users to browse products, manage their shopping carts, and place order inquiries seamlessly.

Currently, this is a **frontend-only application**. To keep operations simple and direct, the checkout process bypasses traditional backend payment gateways and instead formats the user's order into a highly structured message sent directly to the business via WhatsApp. The architecture is modular and scalable, ready for backend integration and further development according to future business requirements.

## ✨ What This App Can Do (Key Features)

- 📱 **WhatsApp Checkout Integration**: Automatically compiles cart items, quantities, total prices, customer details, and individual product links into a formatted WhatsApp message for instant order processing.
- 🛒 **Smart Shopping Cart**: Users can add items, adjust quantities, and remove products. The cart utilizes `sessionStorage` so users don't lose their items if they accidentally refresh the page.
- 🌓 **Dark & Light Mode**: A polished, high-contrast theme toggle that remembers user preferences via `localStorage`.
- 🖼️ **Dedicated Product Pages**: Dynamic routing to individual product pages (`/product/:id`) featuring multi-image galleries, detailed features, and direct cart controls.
- 🔍 **Filtering & Sorting**: Instantly sort the product catalog by "Lowest Price", "Highest Price", "Top Sellers", or "Recommended".
- ⚡ **Single Page Application (SPA)**: Powered by React Router for lightning-fast, seamless transitions between the Shop, Cart, Checkout, and Support pages without reloading the browser.
- 📞 **Support Portal**: A dedicated contact page featuring company headquarters, email, and one-click WhatsApp chat routing.

## 🛠️ Technology Stack

- **Framework**: React.js
- **Routing**: React Router DOM (`v6`)
- **Styling**: CSS / Tailwind CSS (via utility classes)
- **Icons**: Lucide React & Custom SVGs
- **State Management**: React Hooks (`useState`, `useEffect`) + Browser Storage

## 🚀 Future Development Scope

This project is currently running purely on the frontend. Planned future enhancements include:

- Integration with a Node.js/Express or .NET backend.
- Connecting to a database (MongoDB/SQL) to fetch live product inventory.
- Implementing user authentication and order history.
- Replacing the WhatsApp checkout with a native Payment Gateway (e.g., Stripe, Razorpay).

## 💻 How to Run Locally

1. Clone the repository:
   git clone <your-repository-url>

2. Navigate to the project directory:
   cd agri-nova

3. Install dependencies (ensure you have React Router and Lucide Icons installed):
   npm install react-router-dom lucide-react

4. Start the development server:
   npm start

The app will be available at http://localhost:3000.

---

_Built for Global Agri Nova._
