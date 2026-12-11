
<div align="center">

# NOVA STORE

### Modern Fashion E-Commerce Experience

A responsive fashion e-commerce website built with Next.js, React, Tailwind CSS, and Zustand.

<br />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-black?style=for-the-badge&logo=netlify)](https://nova-store-zs1f.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/Arshiya7-dev/Nova-Store)

<br />

![Next.js](https://img.shields.io/badge/Next.js-16.5.1-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-5.1.0-brown)
![Supabase](https://img.shields.io/badge/Supabase-Auth-3ECF8E?logo=supabase)
![Netlify](https://img.shields.io/badge/Deployed_on-Netlify-00C7B7?logo=netlify)

</div>

---

## Overview

**Nova Store** is a modern, responsive fashion e-commerce website designed to provide a smooth and enjoyable online shopping experience.

The project focuses on clean UI design, reusable components, state management, authentication, and responsive layouts.

It was developed as a portfolio project using modern frontend technologies and inspired by professional e-commerce designs.

## Live Demo

Explore the live version:

**[https://nova-store-zs1f.netlify.app/](https://nova-store-zs1f.netlify.app/)**

## Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Shop Page

![Shop Page](./screenshots/shop.png)

### Product Details

![Product Details](./screenshots/product-details.png)

### Wishlist

![Wishlist](./screenshots/wishlist.png)

### Shopping Cart

![Shopping Cart](./screenshots/cart.png)

### Checkout

![Checkout](./screenshots/checkout.png)

### Account

![Account](./screenshots/account.png)

---

## Features

- Modern and responsive fashion e-commerce design
- Responsive navigation and layout
- Hero image slider with multiple slides
- Featured product collections
- Best Sellers and New Arrivals sections
- Trending products section
- Featured customer reviews slider
- Product listing page
- Shopping cart with Zustand state management
- Wishlist functionality
- Persistent cart and wishlist state
- Supabase authentication
- User registration and login
- Account page
- Checkout interface
- Product data management through MockAPI
- Reusable React components
- Loading skeletons and UI animations
- Responsive design for desktop, tablet, and mobile devices

## Technologies Used

<div align="center">

[![My Skills](https://skillicons.dev/icons?i=nextjs,react,js,tailwind,supabase,html,css,git,github,netlify)](https://skillicons.dev)

</div>

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | Component-based UI development |
| JavaScript | Application logic |
| Tailwind CSS 4 | Styling and responsive design |
| Zustand | Global state management |
| Supabase | User authentication |
| MockAPI | Product data API |
| shadcn/ui | UI components |
| Lucide React | Icons |
| Git & GitHub | Version control |
| Netlify | Deployment |

## Project Structure

```text
nova-store/
│
├── public/
│   ├── images/
│   │   └── products/
│   └── ...
│
├── screenshots/
│   ├── home.png
│   ├── shop.png
│   ├── product-details.png
│   ├── wishlist.png
│   ├── cart.png
│   ├── checkout.png
│   └── account.png
│
├── src/
│   ├── app/
│   │   ├── account/
│   │   │   └── page.jsx
│   │   ├── cart/
│   │   │   └── page.jsx
│   │   ├── checkout/
│   │   │   └── page.jsx
│   │   ├── shop/
│   │   │   └── page.jsx
│   │   ├── wishlist/
│   │   │   └── page.jsx
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.jsx
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── products/
│   │   └── ui/
│   │
│   ├── data/
│   │   ├── products.json
│   │   └── shopOnlyProducts.json
│   │
│   ├── lib/
│   │   └── supabase/
│   │
│   └── store/
│
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Application Routes

| Page | Route | Description |
|---|---|---|
| Home | `/` | Main landing page |
| Shop | `/shop` | Product listing |
| Wishlist | `/wishlist` | Saved products |
| Cart | `/cart` | Shopping cart |
| Checkout | `/checkout` | Checkout interface |
| Account | `/account` | Login and registration |

## API & Authentication

### MockAPI

Product data is managed through MockAPI.

**API Endpoint:**

```text
https://6b1954f2024dcaf4a4c223ab.mockapi.io/products
```

### Supabase Authentication

Supabase is used to handle user authentication, including registration and login.

Create a `.env.local` file in the project root and configure the following environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

**Important:** Never commit your `.env.local` file or private credentials to GitHub.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Arshiya7-dev/Nova-Store.git
```

### 2. Navigate to the project directory

```bash
cd Nova-Store
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory and add your Supabase credentials.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for production

```bash
npm run build
```

## Deployment

The project is deployed using Netlify.

**Live Website:** [Nova Store](https://nova-store-zs1f.netlify.app/)

**GitHub Repository:** [Arshiya7-dev/Nova-Store](https://github.com/Arshiya7-dev/Nova-Store)

## Future Improvements

- Advanced product filtering and sorting
- Improved product search experience
- Real payment gateway integration
- Enhanced product details and shopping experience

## Author

**Arshiya Hasani**

Frontend Developer

- GitHub: [@Arshiya7-dev](https://github.com/Arshiya7-dev)
- Live Project: [Nova Store](https://nova-store-zs1f.netlify.app/)

---

<div align="center">

**Built with passion and modern frontend technologies.**

⭐ If you like this project, consider giving it a star!

</div>
