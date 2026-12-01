---
title: Public Mock APIs
description: Static REST APIs with search, sort, and pagination for frontend demos.
---
::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
  :hero-background
#title
  REST endpoints for [frontend demos]{.text-primary}.
#description
  Eight static datasets, plus related groups for e-commerce, banking, healthcare, food delivery, and real estate, with search, sort, and pagination. CORS is open, no API key needed.
#links
  :::u-button
  ---
  to: /getting-started
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::
#default
  :::prose-pre
  ---
  code: |
      curl "https://public-mock-apis.netlify.app/api/ecommerce/users?perPage=2"
  filename: Terminal
  ---
  ```bash [Terminal]
  curl "https://public-mock-apis.netlify.app/api/ecommerce/users?perPage=2"
  ```
  :::
::
::u-page-section{class="dark:bg-neutral-950"}
#title
  Datasets
#features
  :::u-page-card
  ---
  icon: i-lucide-users
  title: Users
  description: Accounts with role, plan, location, and activity fields.
  to: /ecommerce/users
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-car
  title: Cars
  description: Vehicle inventory with dealer, mileage, and feature data.
  to: /endpoints/cars
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-package
  title: Products
  description: Catalog items with pricing, stock, and warehouse fields.
  to: /ecommerce/products
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-receipt
  title: Invoices
  description: Billing records with line items, tax, and payment status.
  to: /ecommerce/invoices
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-credit-card
  title: Transactions
  description: Bank activity with merchant, account, and signed amounts.
  to: /ecommerce/transactions
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-briefcase
  title: Employees
  description: Staff records with department, salary, and manager fields.
  to: /endpoints/employees
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-clapperboard
  title: Movies
  description: Films with genres, cast, ratings, and box office data.
  to: /endpoints/movies
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-book-open
  title: Books
  description: Titles with authors, genres, pricing, and stock status.
  to: /endpoints/books
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-shopping-cart
  title: E-commerce
  description: Categories, customers, orders, shipments, reviews, and coupons.
  to: /ecommerce/overview
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-landmark
  title: Banking
  description: Customers, accounts, cards, transactions, loans, and beneficiaries.
  to: /banking/overview
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-heart-pulse
  title: Healthcare
  description: Doctors, patients, appointments, prescriptions, and lab reports.
  to: /healthcare/overview
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-utensils-crossed
  title: Food delivery
  description: Restaurants, dishes, orders, riders, and reviews.
  to: /food/overview
  ---
  :::
  :::u-page-card
  ---
  icon: i-lucide-building
  title: Real estate
  description: Properties, agents, inquiries, and viewings.
  to: /realestate/overview
  ---
  :::
::
